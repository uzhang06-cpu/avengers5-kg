/* ============================================================
   访问统计埋点（自托管，无第三方）
   - 只在 http/https 下启用，file:// 双击本地打开不发任何请求
   - 用 localStorage 生成匿名访客 ID（不含任何个人信息）
   - 会话 30 分钟无操作算新的一次（切走再回来超时也会换新会话）
   - 停留时长 = 页面可见状态的累计时长，每 20 秒心跳一次，切走/关闭时再补报；
     同一会话里刷新页面会接着上次的累计值往上加
   - 上报接口默认同源 /api/collect，可在页面里先设 window.A5_ANALYTICS_ENDPOINT 改地址
   ============================================================ */
(function () {
  'use strict';
  if (!/^https?:$/.test(location.protocol)) return;
  try { if (window.localStorage && localStorage.getItem('a5_optout') === '1') return; } catch (e) { /* 隐私模式 */ }

  var ENDPOINT = window.A5_ANALYTICS_ENDPOINT || '/api/collect';
  var SESSION_GAP = 30 * 60 * 1000;
  var HEARTBEAT_MS = 20000;
  var MAX_QUEUE = 200;

  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  function ssGet(k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } }
  function ssSet(k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) {} }

  function uid() {
    var a = new Uint8Array(12), i, s = '';
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(a);
    else for (i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256);
    for (i = 0; i < a.length; i++) s += (a[i] < 16 ? '0' : '') + a[i].toString(16);
    return s;
  }

  var vid = lsGet('a5_vid');
  if (!vid) { vid = uid(); lsSet('a5_vid', vid); }

  var sid = ssGet('a5_sid');
  var sidTs = Number(ssGet('a5_sid_ts') || 0);
  if (!sid || !sidTs || Date.now() - sidTs > SESSION_GAP) sid = uid();
  function touchSession() { ssSet('a5_sid', sid); ssSet('a5_sid_ts', String(Date.now())); }

  /* ---------------- 本次加载的停留时长（同一会话刷新后累加） ---------------- */
  function loadDwell() {
    var raw = ssGet('a5_dwell_base') || '';
    var i = raw.lastIndexOf(':');
    if (i > 0 && raw.slice(0, i) === sid) {
      var n = Number(raw.slice(i + 1));
      if (isFinite(n) && n >= 0) return Math.min(n, 24 * 3600 * 1000);
    }
    return 0;
  }
  var dwell = loadDwell();
  var last = Date.now();
  var visible = document.visibilityState !== 'hidden';
  touchSession();

  /* ---------------- 上报队列 ---------------- */
  var queue = [];
  var flushTimer = null;
  var sending = false;

  function scheduleFlush(ms) {
    if (flushTimer) return;
    flushTimer = window.setTimeout(function () { flushTimer = null; flush(false); }, ms || 1200);
  }
  function post(body) {
    var opts = {
      method: 'POST',
      body: body,
      keepalive: true,
      credentials: 'omit',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' }
    };
    if (window.AbortController) {
      var ctrl = new AbortController();
      opts.signal = ctrl.signal;
      var timer = window.setTimeout(function () { ctrl.abort(); }, 15000);
      return fetch(ENDPOINT, opts).then(function (res) {
        window.clearTimeout(timer);
        return res;
      }, function (err) {
        window.clearTimeout(timer);
        throw err;
      });
    }
    return fetch(ENDPOINT, opts);
  }
  function flush(beacon) {
    if (!queue.length) return;
    if (!beacon && sending) { scheduleFlush(600); return; }
    var events = queue.slice(0, 30);
    queue = queue.slice(30);
    var body = JSON.stringify({ sid: sid, vid: vid, events: events });
    if (beacon) {
      try {
        if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, body)) {
          if (queue.length) flush(true);
          return;
        }
      } catch (e) {}
      try { post(body); } catch (e) {}
      return;
    }
    sending = true;
    function requeue() {
      queue = events.concat(queue).slice(0, MAX_QUEUE);
      scheduleFlush(3000);
    }
    try {
      post(body).then(function (res) {
        sending = false;
        if (res.ok) {
          if (queue.length) scheduleFlush(400);
          return;
        }
        // 4xx（除限流）说明这批数据本身有问题，重发也没用，直接丢；5xx 和 429 稍后重试
        if (res.status === 429 || res.status >= 500) requeue();
        else if (queue.length) scheduleFlush(400);
      }, function () {
        sending = false;
        requeue();
      });
    } catch (e) {
      sending = false;
      requeue();
    }
  }
  function push(ev) {
    if (queue.length >= MAX_QUEUE) queue.shift();
    queue.push(ev);
    if (queue.length >= 20) flush(false);
    else scheduleFlush(1200);
  }

  /* ---------------- 停留时长 ---------------- */
  function tick() {
    var t = Date.now();
    var dt = t - last;
    last = t;
    if (visible && dt > 0) dwell += Math.min(dt, 45000);
  }
  function sendDwell() {
    touchSession();
    if (dwell > 0) {
      ssSet('a5_dwell_base', sid + ':' + Math.round(dwell));
      push({ t: 'dwell', dur: Math.round(dwell) });
    }
  }

  /* ---------------- 首次进入 ---------------- */
  var ref = document.referrer || '';
  try { if (ref && new URL(ref).host === location.host) ref = ''; } catch (e) { ref = ''; }
  push({ t: 'page_view', ref: ref.slice(0, 400), path: (location.pathname || '/').slice(0, 100) });

  document.addEventListener('visibilitychange', function () {
    tick();
    if (document.visibilityState === 'hidden') {
      visible = false;
      sendDwell();
      flush(true);
      return;
    }
    // 切走超过 30 分钟再回来：算一次新会话
    var ts = Number(ssGet('a5_sid_ts') || 0);
    if (ts && Date.now() - ts > SESSION_GAP) {
      sid = uid();
      dwell = 0;
      touchSession();
      push({ t: 'page_view', ref: '', path: (location.pathname || '/').slice(0, 100) });
    }
    visible = true;
    last = Date.now();
  });
  window.addEventListener('pagehide', function () {
    tick();
    sendDwell();
    flush(true);
  });
  window.setInterval(function () {
    tick();
    if (visible) sendDwell();
  }, HEARTBEAT_MS);

  /* ---------------- 给页面交互用的埋点入口 ---------------- */
  window.__a5Track = function (type, data) {
    if (!type) return;
    var ev = { t: String(type) };
    if (data) {
      if (data.value != null) ev.value = String(data.value).slice(0, 80);
      if (data.name != null) ev.name = String(data.name).slice(0, 60);
    }
    push(ev);
  };
})();
