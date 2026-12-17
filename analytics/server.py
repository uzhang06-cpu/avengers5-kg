#!/usr/bin/env python3
"""复联5知识图谱 · 统计服务（HTTP 层）

架构：两副面孔、一个服务
  图谱首页  /                    公开
  埋点上报  POST /api/collect     公开（前端批量上报，写 PostgreSQL）
  后台看板  /admin               页面公开、无数据；数据要 ADMIN_TOKEN
  看板数据  GET  /api/stats       Bearer ADMIN_TOKEN
  在线取数  POST /api/query       Bearer ADMIN_TOKEN → 用只读数据库账号执行一条 SELECT（5 秒超时、最多 500 行）
  查询模板  GET  /api/sql/samples Bearer ADMIN_TOKEN → queries.sql 里的模板列表
  健康检查  GET  /healthz         顺便 ping 一下数据库

环境变量：
  PORT                   监听端口，默认 8080（Sealos 容器端口填同一个）
  DATABASE_URL           PostgreSQL 连接串（应用读写账号），必填
  ANALYST_DATABASE_URL   PostgreSQL 连接串（只读账号），配了才开放在线 SQL 取数
  ADMIN_TOKEN            后台密码；不设则每次启动随机生成并打印到日志
  WEB_DIR                静态文件目录（index.html / admin.html），默认项目根目录
  TZ_OFFSET_HOURS        按哪个时区切天/小时，默认 8（北京时间）
"""
from __future__ import annotations

import gzip
import hashlib
import hmac
import ipaddress
import json
import os
import re
import secrets
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

import db
from query import split_statements

BASE_DIR = Path(__file__).resolve().parent
ADMIN_HTML = BASE_DIR / "admin.html"
QUERIES_FILE = BASE_DIR / "queries.sql"


def _web_dir() -> Path:
    env = os.environ.get("WEB_DIR")
    if env:
        return Path(env)
    if (BASE_DIR.parent / "index.html").exists():
        return BASE_DIR.parent
    return BASE_DIR


WEB_DIR = _web_dir()
PORT = int(os.environ.get("PORT") or 8080)
HOST = os.environ.get("HOST") or "0.0.0.0"

MAX_BODY = 16 * 1024
MAX_QUERY_BODY = 64 * 1024
MAX_SQL_LEN = 20000
AUTH_FAIL_LIMIT = 10       # 同一 IP 5 分钟内输错后台密码达到这个次数就暂时锁定
AUTH_FAIL_WINDOW = 300.0
BOT_RE = re.compile(
    r"bot\b|crawler|spider|slurp|bingpreview|mediapartners|facebookexternalhit|yandex|"
    r"python-requests|curl/|wget/|go-http-client|httpclient|okhttp|libwww|scrapy",
    re.I,
)
ID_RE = re.compile(r"^[A-Za-z0-9_-]{8,40}$")
CTRL_RE = re.compile(r"[\x00-\x1f\x7f]")


ADMIN_TOKEN = ""
# 可信反代（同机或集群内）的直连对端地址段：RFC1918 私网
_PROXY_NETS_V4 = tuple(ipaddress.ip_network(n) for n in ("10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16"))


def load_token() -> str:
    return os.environ.get("ADMIN_TOKEN", "").strip() or secrets.token_urlsafe(18)


def detect_device(ua: str) -> str:
    ua = (ua or "").lower()
    if re.search(r"ipad|tablet|playbook|silk", ua) or ("android" in ua and "mobile" not in ua):
        return "平板"
    if re.search(r"mobi|iphone|ipod|android|windows phone|harmonyos", ua):
        return "手机"
    return "电脑"


def ref_host(ref: str) -> str:
    if not ref:
        return "直接访问"
    try:
        host = (urlparse(ref).netloc or "").lower()
    except ValueError:
        return "直接访问"
    if not host:
        return "直接访问"
    if host.startswith("www."):
        host = host[4:]
    return host[:80]


def clean_text(val, limit: int) -> str:
    if val is None:
        return ""
    return CTRL_RE.sub(" ", str(val)).strip()[:limit]


def valid_id(val) -> bool:
    return isinstance(val, str) and bool(ID_RE.match(val))


# ---------------------------------------------------------------- 上报内容清洗
def clean_events(events: list) -> list[dict]:
    """把上报的事件白名单化、截断长度，返回给 db.ingest 用的干净列表。"""
    out: list[dict] = []
    for ev in events[: db.MAX_BATCH]:
        if not isinstance(ev, dict):
            continue
        t = ev.get("t")
        if t == "page_view":
            out.append({"t": "page_view"})
        elif t == "dwell":
            dur = ev.get("dur")
            if isinstance(dur, (int, float)) and dur >= 0:
                out.append({"t": "dwell", "dur": min(dur, db.MAX_DURATION_MS)})
        elif isinstance(t, str) and t in db.EVENT_TYPES:
            out.append({"t": t, "value": clean_text(ev.get("value"), 80), "name": clean_text(ev.get("name"), 60)})
    return out


# ---------------------------------------------------------------- 限流
_rl_lock = threading.Lock()
_rl_hits: dict[str, list[float]] = {}
_rl_last_sweep = [0.0]
RL_SWEEP_AT = 5000
RL_MAX_KEYS = 20000


def rate_ok(key: str, limit: int, window: float) -> bool:
    now = time.time()
    cutoff = now - window
    with _rl_lock:
        if len(_rl_hits) > RL_SWEEP_AT and now - _rl_last_sweep[0] > 10:
            _rl_last_sweep[0] = now
            for k in [k for k, v in _rl_hits.items() if not v or v[-1] < cutoff]:
                _rl_hits.pop(k, None)
        arr = _rl_hits.get(key)
        if arr is None:
            if len(_rl_hits) >= RL_MAX_KEYS:
                return False
            arr = []
            _rl_hits[key] = arr
        while arr and arr[0] < cutoff:
            arr.pop(0)
        if len(arr) >= limit:
            return False
        arr.append(now)
        return True


# ---------------------------------------------------------------- 后台密码防爆破
_auth_lock = threading.Lock()
_auth_fail: dict[str, list[float]] = {}


def auth_blocked(ip: str) -> bool:
    now = time.time()
    cutoff = now - AUTH_FAIL_WINDOW
    with _auth_lock:
        arr = _auth_fail.get(ip)
        if not arr:
            return False
        while arr and arr[0] < cutoff:
            arr.pop(0)
        if not arr:
            _auth_fail.pop(ip, None)
            return False
        return len(arr) >= AUTH_FAIL_LIMIT


def auth_failed(ip: str) -> None:
    now = time.time()
    with _auth_lock:
        if len(_auth_fail) >= 5000:
            cutoff = now - AUTH_FAIL_WINDOW
            for k in [k for k, v in _auth_fail.items() if not v or v[-1] < cutoff]:
                _auth_fail.pop(k, None)
        if len(_auth_fail) < 20000:
            _auth_fail.setdefault(ip, []).append(now)


def auth_succeeded(ip: str) -> None:
    with _auth_lock:
        _auth_fail.pop(ip, None)


# ---------------------------------------------------------------- 静态文件
_static_lock = threading.Lock()
_static_cache: dict[str, tuple[float, bytes, bytes, str]] = {}


def load_static(path: Path):
    try:
        mtime = path.stat().st_mtime
    except OSError:
        return None
    with _static_lock:
        hit = _static_cache.get(str(path))
        if hit and hit[0] == mtime:
            return hit[1], hit[2], hit[3]
    raw = path.read_bytes()
    gz = gzip.compress(raw, compresslevel=6, mtime=0)
    etag = '"' + hashlib.sha1(raw).hexdigest()[:16] + '"'
    with _static_lock:
        _static_cache[str(path)] = (mtime, raw, gz, etag)
    return raw, gz, etag


def admin_path() -> Path:
    for p in (WEB_DIR / "admin.html", ADMIN_HTML):
        if p.exists():
            return p
    return ADMIN_HTML


_samples_cache: dict = {"mtime": None, "items": []}
_samples_lock = threading.Lock()


def load_samples() -> list[dict]:
    """解析 queries.sql 成 [{title, sql}]，文件变了自动重读。"""
    try:
        mtime = QUERIES_FILE.stat().st_mtime
    except OSError:
        return []
    with _samples_lock:
        if _samples_cache["mtime"] == mtime:
            return _samples_cache["items"]
    try:
        text = QUERIES_FILE.read_text(encoding="utf-8-sig")
    except OSError:
        return []
    items = [{"title": t or f"查询 {i + 1}", "sql": s + ";"} for i, (t, s) in enumerate(split_statements(text))]
    with _samples_lock:
        _samples_cache["mtime"] = mtime
        _samples_cache["items"] = items
    return items


# ---------------------------------------------------------------- HTTP
class Handler(BaseHTTPRequestHandler):
    server_version = "A5Stats/2.0"
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):
        return

    def handle(self):
        try:
            super().handle()
        except (ConnectionError, TimeoutError):
            pass

    def _send(self, code: int, body: bytes = b"", ctype: str = "text/plain; charset=utf-8", extra: dict | None = None):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        if code != 204:
            self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        if extra:
            for k, v in extra.items():
                self.send_header(k, v)
        if self.close_connection and not (extra and "Connection" in extra):
            self.send_header("Connection", "close")
        self.end_headers()
        if body:
            try:
                self.wfile.write(body)
            except (BrokenPipeError, ConnectionResetError):
                pass

    def _json(self, code: int, obj: dict):
        text = json.dumps(obj, ensure_ascii=False, allow_nan=False)
        self._send(code, text.encode("utf-8"), "application/json; charset=utf-8",
                   {"Cache-Control": "no-store"})

    def _send_static(self, path: Path, ctype: str, cache: str):
        item = load_static(path)
        if not item:
            self._send(404, b"not found")
            return
        raw, gz, etag = item
        headers = {"Cache-Control": cache, "ETag": etag, "Vary": "Accept-Encoding"}
        if self.headers.get("If-None-Match") == etag:
            self.send_response(304)
            for k, v in headers.items():
                self.send_header(k, v)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        if "gzip" in (self.headers.get("Accept-Encoding") or "").lower():
            headers["Content-Encoding"] = "gzip"
            body = gz
        else:
            body = raw
        self._send(200, body, ctype, headers)

    def _trust_proxy(self) -> bool:
        """X-Forwarded-For 只在「前面确实有反向代理」时才信。
        TRUST_PROXY=1 总是信，=0 从不信；默认 auto：只有直连对端是内网/回环地址（同机或集群内的 ingress）才信。"""
        mode = (os.environ.get("TRUST_PROXY") or "auto").strip().lower()
        if mode in ("1", "true", "yes"):
            return True
        if mode in ("0", "false", "no"):
            return False
        peer = self.client_address[0] if self.client_address else ""
        try:
            ip = ipaddress.ip_address(peer)
        except ValueError:
            return False
        # 只认同机 / 内网地址作为反代：回环、RFC1918 私网、链路本地、IPv6 ULA
        if ip.is_loopback or ip.is_link_local:
            return True
        if ip.version == 4:
            return any(ip in net for net in _PROXY_NETS_V4)
        return ip in ipaddress.ip_network("fc00::/7")

    def _client_ip(self) -> str:
        if self._trust_proxy():
            xff = self.headers.get("X-Forwarded-For") or ""
            for part in reversed(xff.split(",")):
                cand = part.strip()
                try:
                    return str(ipaddress.ip_address(cand))
                except ValueError:
                    continue
        return self.client_address[0] if self.client_address else "unknown"

    def _authed(self, qs: dict) -> bool:
        tok = self.headers.get("Authorization") or ""
        if tok.lower().startswith("bearer "):
            tok = tok[7:].strip()
        else:
            tok = ""
        return bool(ADMIN_TOKEN) and hmac.compare_digest(tok.encode("utf-8"), ADMIN_TOKEN.encode("utf-8"))

    def _require_auth(self) -> bool:
        """检查后台权限；未通过时已写好响应，返回 False。"""
        ip = self._client_ip()
        if auth_blocked(ip):
            self.close_connection = True  # 请求体可能没读，不能留着长连接
            self._json(429, {"error": "too many attempts"})
            return False
        if not self._authed({}):
            auth_failed(ip)
            self.close_connection = True
            self._json(401, {"error": "unauthorized"})
            return False
        auth_succeeded(ip)
        return True

    def _read_json_body(self, max_len: int, too_large: int | None = None):
        """返回 (obj, None) 或 (None, 错误信息)。凡是没有把请求体整段读完就返回错误的分支，都关闭连接。"""
        if self.headers.get("Transfer-Encoding"):
            self.close_connection = True
            self._json(411, {"error": "content-length required"})
            return None
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            length = -1
        if length <= 0:
            self.close_connection = True
            self._json(400, {"error": "empty body"})
            return None
        if length > max_len:
            self.close_connection = True
            self._json(413, {"error": "too large"})
            return None
        body = self.rfile.read(length)
        if len(body) < length:
            self.close_connection = True
            return None
        try:
            payload = json.loads(body.decode("utf-8"))
        except (ValueError, UnicodeDecodeError):
            self._json(400, {"error": "bad json"})
            return None
        if not isinstance(payload, dict):
            self._json(400, {"error": "bad json"})
            return None
        return payload

    def do_GET(self):
        u = urlparse(self.path)
        path = u.path
        qs = parse_qs(u.query)
        if path in ("/", "/index.html"):
            self._send_static(WEB_DIR / "index.html", "text/html; charset=utf-8", "public, max-age=60")
        elif path in ("/admin", "/admin.html"):
            self._send_static(admin_path(), "text/html; charset=utf-8", "no-store")
        elif path == "/api/stats":
            if not self._require_auth():
                return
            try:
                days = int((qs.get("days") or ["30"])[0])
            except ValueError:
                days = 30
            days = max(1, min(days, 365))
            try:
                data = db.compute_stats(days)
            except Exception as exc:
                sys.stderr.write(f"[stats] {exc!r}\n")
                self._json(500, {"error": "stats failed", "message": "统计数据查询失败，请稍后再试"})
                return
            data["sqlConsole"] = db.sql_enabled()
            self._json(200, data)
        elif path == "/api/sql/samples":
            if not self._require_auth():
                return
            self._json(200, {"enabled": db.sql_enabled(), "samples": load_samples()})
        elif path == "/healthz":
            if db.ping():
                self._send(200, b"ok")
            else:
                self._send(503, b"db down")
        elif path == "/favicon.ico":
            self._send(204)
        else:
            self._send(404, b"not found")

    def do_POST(self):
        u = urlparse(self.path)
        if u.path == "/api/collect":
            self._post_collect()
        elif u.path == "/api/query":
            self._post_query()
        else:
            self.close_connection = True
            self._send(404, b"not found")

    def _post_collect(self):
        if not rate_ok("c:" + self._client_ip(), 300, 60):
            self.close_connection = True
            self._json(429, {"error": "slow down"})
            return
        payload = self._read_json_body(MAX_BODY)
        if payload is None:
            return
        sid, vid, events = payload.get("sid"), payload.get("vid"), payload.get("events")
        if not (valid_id(sid) and valid_id(vid) and isinstance(events, list)):
            self._json(400, {"error": "bad payload"})
            return
        ua = self.headers.get("User-Agent") or ""
        if BOT_RE.search(ua):
            self._send(204)
            return
        cleaned = clean_events(events)
        ref = "直接访问"
        entry = "/"
        for ev in events:
            if isinstance(ev, dict) and ev.get("t") == "page_view":
                ref = ref_host(str(ev.get("ref") or "")[:500])
                entry = clean_text(ev.get("path") or "/", 100) or "/"
                break
        try:
            db.ingest(sid, vid, cleaned, detect_device(ua), ref, entry)
        except Exception as exc:  # 统计失败不能影响前端；写日志方便排查
            sys.stderr.write(f"[collect] {exc!r}\n")
            self._json(503, {"error": "store unavailable"})
            return
        self._send(204)

    def _post_query(self):
        if not rate_ok("q:" + self._client_ip(), 60, 60):
            self.close_connection = True
            self._json(429, {"error": "slow down"})
            return
        if not self._require_auth():
            return
        payload = self._read_json_body(MAX_QUERY_BODY)
        if payload is None:
            return
        sql_text = payload.get("sql")
        if not isinstance(sql_text, str) or not sql_text.strip():
            self._json(400, {"error": "sql_error", "message": "sql 不能为空"})
            return
        if len(sql_text) > MAX_SQL_LEN:
            self._json(400, {"error": "sql_error", "message": f"SQL 太长了（上限 {MAX_SQL_LEN} 字符）"})
            return
        try:
            result = db.run_query(sql_text, payload.get("max_rows", db.QUERY_DEFAULT_ROWS))
        except db.QueryDisabled as exc:
            self._json(503, {"error": "sql_disabled", "message": str(exc)})
            return
        except db.QueryError as exc:
            self._json(400, {"error": "sql_error", "message": str(exc)})
            return
        except Exception as exc:
            sys.stderr.write(f"[query] {exc!r}\n")
            self._json(500, {"error": "server_error", "message": "服务端执行出错，请稍后再试"})
            return
        self._json(200, result)


def main():
    global ADMIN_TOKEN
    ADMIN_TOKEN = load_token()
    try:
        db.init(log=lambda m: print(m, flush=True))
    except Exception as exc:
        print(f"[a5stats] 启动失败：{exc}", file=sys.stderr, flush=True)
        sys.exit(1)
    try:
        srv = ThreadingHTTPServer((HOST, PORT), Handler)
    except OSError as exc:
        print(f"无法监听 {HOST}:{PORT}: {exc}", file=sys.stderr)
        sys.exit(1)
    srv.daemon_threads = True
    print(f"[a5stats] listening on http://{HOST}:{PORT}")
    print(f"[a5stats] web dir : {WEB_DIR}")
    print(f"[a5stats] database: PostgreSQL（{db._redact(db.DATABASE_URL)}）")
    if os.environ.get("ADMIN_TOKEN", "").strip():
        print("[a5stats] admin   : /admin  (token from env ADMIN_TOKEN)")
        if len(ADMIN_TOKEN) < 10:
            print("[a5stats] 提示：ADMIN_TOKEN 太短，线上请换成至少 12 位的随机字符串")
    else:
        print(f"[a5stats] admin   : /admin  token: {ADMIN_TOKEN}  (auto-generated)")
    print(f"[a5stats] sql     : {'已开启（只读账号）' if db.sql_enabled() else '未开启（没配 ANALYST_DATABASE_URL）'}")
    sys.stdout.flush()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        srv.server_close()
        db.close()


if __name__ == "__main__":
    main()
