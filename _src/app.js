/* ============================================================
   Avengers: Doomsday · Interactive Knowledge Graph
   D3 v7 · single-file build · no external images
   ============================================================ */
'use strict';

function boot() {
  if (window.__DOOMSDAY_BOOTED__) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const MOBILE_QUERY = '(max-width: 820px) and (orientation: portrait)';
  const TOUCH_QUERY = '(hover: none) and (pointer: coarse)';
  const COMPACT_LAND_QUERY = '(max-height: 520px) and (orientation: landscape)';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobileMq = window.matchMedia(MOBILE_QUERY);
  const isMobile = () => mobileMq.matches;
  const isCompactLandscape = () => window.matchMedia(COMPACT_LAND_QUERY).matches;
  const isTouchOnly = () => window.matchMedia(TOUCH_QUERY).matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const layoutName = () => isCompactLandscape() ? 'landscape' : (isMobile() ? (window.innerHeight <= 700 ? 'mobile-short' : 'mobile') : 'desktop');
  let layoutMode = layoutName();
  const isMobileLayout = () => layoutMode !== 'desktop';
  const activeMobileLayout = () => layoutMode === 'mobile-short' ? MOBILE_SHORT_LAYOUT : (layoutMode === 'landscape' ? MOBILE_LANDSCAPE_LAYOUT : MOBILE_LAYOUT);
  const homeFor = (n) => {
    const l = isMobileLayout() ? activeMobileLayout() : null;
    return (l && l.homes[n.id]) ? l.homes[n.id] : n.home;
  };
  const labelFor = (n) => n.shortName;
  const factionVisualCache = new Map();
  const factionVisual = (fid) => {
    const f = FACTIONS[fid];
    if (!isMobileLayout()) return f;
    const key = layoutMode + ':' + fid;
    if (!factionVisualCache.has(key)) {
      const homes = NODES.filter((n) => n.faction === fid).map((n) => homeFor(n));
      if (!homes.length) { factionVisualCache.set(key, f); return f; }
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      homes.forEach((h) => {
        minX = Math.min(minX, h.x); maxX = Math.max(maxX, h.x);
        minY = Math.min(minY, h.y); maxY = Math.max(maxY, h.y);
      });
      const pad = 46;
      factionVisualCache.set(key, Object.assign({}, f, {
        anchor: { x: (minX + maxX) / 2, y: (minY + maxY) / 2 },
        aura: { rx: (maxX - minX) / 2 + pad, ry: (maxY - minY) / 2 + pad }
      }));
    }
    return factionVisualCache.get(key);
  };
  const avatarSrc = (n) => (typeof AVATARS !== 'undefined' && AVATARS[n.id]) ? AVATARS[n.id] : '';
  const lifeOf = (n) => LIFE_STATES[n.life] || LIFE_STATES.alive;
  const debutOf = (n) => MOVIES[n.debut] || null;
  const eraOf = (n) => {
    const d = debutOf(n);
    if (!d) return 'modern';
    const e = DEBUT_ERAS.find((x) => d.y >= x.from && d.y <= x.to);
    return e ? e.id : 'modern';
  };
  const releaseOf = (n) => (n.statusKind === 'confirmed' ? 'confirmed' : (n.statusKind === 'teased' ? 'teased' : 'unannounced'));
  const debutText = (n) => { const d = debutOf(n); return d ? `《${d.t}》${d.y}` : '暂无'; };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const endId = (v) => (v && typeof v === 'object') ? v.id : v;
  const hexToRgba = (hex, alpha) => {
    let h = String(hex || '#94A3B8').replace('#', '');
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    const n = parseInt(h, 16);
    if (Number.isNaN(n)) return `rgba(148, 163, 184, ${alpha})`;
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  };

  /* ------------------------------------------------------------
     DOM refs
     ------------------------------------------------------------ */
  const svgEl = $('#graph');
  const filterRail = $('#filterRail');
  const searchWrap = $('#searchWrap');
  const searchPill = $('#searchPill');
  const searchInput = $('#searchInput');
  const searchClear = $('#searchClear');
  const searchResults = $('#searchResults');
  const statsEl = $('#stats');
  const statsText = $('#statsText');
  const hintEl = $('#hint');
  const drawerEl = $('#drawer');
  const drawerScroll = $('#drawerScroll');
  const drawerContent = $('#drawerContent');
  const drawerClose = $('#drawerClose');
  const drawerGrip = $('#drawerGrip');
  const hoverCard = $('#hoverCard');
  const legendPanel = $('#legendPanel');
  const legendBody = $('#legendBody');
  const legendClose = $('#legendClose');
  const btnLegend = $('#btnLegend');
  const btnZoomIn = $('#btnZoomIn');
  const btnZoomOut = $('#btnZoomOut');
  const btnReset = $('#btnReset');
  const filterPanel = $('#filterPanel');
  const filterScroll = $('#filterScroll');
  const filterBackdrop = $('#filterBackdrop');
  const filterCloseBtn = $('#filterClose');
  const filterClearBtn = $('#filterClear');
  const filterDoneBtn = $('#filterDone');
  const filterResultEl = $('#filterResult');
  const loaderEl = $('#loader');
  const fatalEl = $('#fatal');
  // 埋点：analytics.js 提供 window.__a5Track，本地 file:// 打开时不存在，直接跳过
  const track = (type, data) => { if (typeof window.__a5Track === 'function') window.__a5Track(type, data); };

  if (!svgEl || !filterRail || !searchInput || !drawerEl || !filterPanel) return;
  window.__DOOMSDAY_BOOTED__ = true;

  /* ------------------------------------------------------------
     Data prep
     ------------------------------------------------------------ */
  const factionKeys = Object.keys(FACTIONS);
  const nodeById = new Map(NODES.map((n) => [n.id, n]));
  const edges = EDGES.map((raw) => Object.assign({}, raw));
  const edgeById = new Map(edges.map((e) => [e.id, e]));

  const degreeById = new Map(NODES.map((n) => [n.id, 0]));
  edges.forEach((e) => {
    const s = endId(e.source), t = endId(e.target);
    degreeById.set(s, (degreeById.get(s) || 0) + 1);
    degreeById.set(t, (degreeById.get(t) || 0) + 1);
  });

  // Quiet data sanity checks (do not break rendering)
  const pairSeen = new Set();
  edges.forEach((e) => {
    const s = endId(e.source), t = endId(e.target);
    if (!nodeById.has(s) || !nodeById.has(t)) console.warn('[graph] edge points to missing node:', e.id, s, t);
    if (!RELATION_TYPES[e.type]) console.warn('[graph] unknown relation type:', e.id, e.type);
    const key = [s, t].sort().join('|');
    if (pairSeen.has(key)) console.warn('[graph] duplicate pair:', e.id, key);
    pairSeen.add(key);
    (e.movies || []).forEach((mk) => { if (!MOVIES[mk]) console.warn('[graph] unknown movie key:', e.id, mk); });
  });
  NODES.forEach((n) => {
    if (!FACTIONS[n.faction]) console.warn('[graph] unknown faction:', n.id, n.faction);
    if (!ICONS[n.icon]) console.warn('[graph] unknown icon:', n.id, n.icon);
    if (!LIFE_STATES[n.life]) console.warn('[graph] unknown life state:', n.id, n.life);
    if (!MOVIES[n.debut]) console.warn('[graph] unknown debut movie:', n.id, n.debut);
    (n.movies || []).forEach((mk) => { if (!MOVIES[mk]) console.warn('[graph] unknown movie key:', n.id, mk); });
    n._release = releaseOf(n);
    n._era = eraOf(n);
  });

  const createDefaultFilters = () => ({ factions: new Set(factionKeys), life: new Set(), era: new Set(), release: new Set() });

  const state = {
    hover: null,
    selected: null,
    filters: createDefaultFilters(),
    drawerOpen: false,
    filterOpen: false,
    searchOpen: false,
    searchMatches: [],
    searchIdx: -1,
    legendOpen: false,
    dragging: false,
    lastDragEnd: 0,
    pointerDown: null,
    pointerMoved: false,
    sheetExpanded: false,
    sheetDragging: false,
    lastSheetDragEnd: 0,
    returnFocus: null
  };

  let currentTransform = null;
  let nodeSel = null, edgeLineSel = null, labelSel = null;
  let svg = null, zoom = null, simulation = null;
  let viewport = null, aurasLayer = null, edgeLabelsLayer = null;
  let filterMoreBtn = null;
  const edgeLineById = new Map();
  const labelPosById = new Map();
  const edgeGradById = new Map();

  const isNodeVisible = (n) => {
    const f = state.filters;
    if (!f.factions.has(n.faction)) return false;
    if (f.life.size && !f.life.has(n.life)) return false;
    if (f.era.size && !f.era.has(n._era)) return false;
    if (f.release.size && !f.release.has(n._release)) return false;
    return true;
  };
  const isFilteredState = () => {
    const f = state.filters;
    return f.factions.size !== factionKeys.length || f.life.size > 0 || f.era.size > 0 || f.release.size > 0;
  };
  const isEdgeVisible = (e) => {
    const s = nodeById.get(endId(e.source));
    const t = nodeById.get(endId(e.target));
    return !!(s && t && isNodeVisible(s) && isNodeVisible(t));
  };

  /* ------------------------------------------------------------
     Text measurement + small UI icons
     ------------------------------------------------------------ */
  const measureCanvas = document.createElement('canvas');
  const measureCtx = measureCanvas.getContext('2d');
  const FONT_STACK = '"Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif';
  const FONT_NODE = `600 12.5px ${FONT_STACK}`;
  const FONT_NODE_T1 = `700 13px ${FONT_STACK}`;
  const FONT_NODE_M = `600 15px ${FONT_STACK}`;
  const FONT_NODE_M_T1 = `700 15.5px ${FONT_STACK}`;
  const FONT_EDGE = `600 12px ${FONT_STACK}`;
  const textWidth = (text, font) => {
    if (!measureCtx) return String(text).length * 12;
    measureCtx.font = font;
    return measureCtx.measureText(String(text)).width;
  };
  const labelWidthFor = (label) => Math.ceil(textWidth(label, FONT_EDGE)) + 36;
  const nodeFont = (n) => isMobileLayout()
    ? (n.tier === 1 ? FONT_NODE_M_T1 : FONT_NODE_M)
    : (n.tier === 1 ? FONT_NODE_T1 : FONT_NODE);
  const nodeLabelHalf = (n) => Math.max(n.r + 6, textWidth(labelFor(n), nodeFont(n)) / 2 + 5);

  const UI_ICONS = {
    quote: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 11H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4c0 3-1.5 5-4 6M20 11h-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4c0 3-1.5 5-4 6"/></svg>',
    target: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></svg>',
    film: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M8 5v14M16 5v14M3 10h5M3 14h5M16 10h5M16 14h5"/></svg>',
    chat: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.2-4A8 8 0 1 1 20 12z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>',
    chevron: '<svg class="rel-arrow" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'
  };

  function miniAvatar(n, size = 30, extraClass = '') {
    const f = FACTIONS[n.faction];
    const src = avatarSrc(n);
    const inner = src
      ? `<img src="${src}" alt="" draggable="false">`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round">${ICONS[n.icon] || ''}</svg>`;
    return `<span class="mini-avatar${src ? ' has-photo' : ''} ${extraClass}" style="--sz:${size}px;--c:${f.color};--cl:${f.light};--cd:${f.deep};" aria-hidden="true">${inner}</span>`;
  }
  function nodeVars(n) {
    const f = FACTIONS[n.faction];
    return `--c:${f.color};--cl:${f.light};--cd:${f.deep};`;
  }
  function moviePillHTML(key) {
    const m = MOVIES[key];
    if (!m) return '';
    return `<span class="movie-pill${key === 'doomsday' ? ' is-current' : ''}"><span>${esc(m.t)}</span><span class="my">${esc(String(m.y))}</span></span>`;
  }

  /* ------------------------------------------------------------
     Starfield background (deterministic, DPR-aware)
     ------------------------------------------------------------ */
  function initStarfield() {
    const canvas = $('#starfield');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    function draw() {
      const w = window.innerWidth, h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      let seed = 20261214;
      const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      const count = Math.round(clamp((w * h) / 9000, 90, 220));
      for (let i = 0; i < count; i++) {
        const x = rand() * w, y = rand() * h, r = 0.35 + rand() * 1.25, a = 0.1 + rand() * 0.46;
        const tone = rand();
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = tone > 0.84 ? `rgba(253,230,138,${a})` : tone > 0.58 ? `rgba(165,243,252,${a})` : `rgba(203,213,225,${a})`;
        ctx.fill();
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) {
        const x = rand() * w, y = rand() * h * 0.82 + h * 0.04;
        const len = 4 + rand() * 6, a = 0.22 + rand() * 0.26;
        ctx.strokeStyle = `rgba(219,234,254,${a})`;
        ctx.beginPath();
        ctx.moveTo(x - len, y); ctx.lineTo(x + len, y);
        ctx.moveTo(x, y - len); ctx.lineTo(x, y + len);
        ctx.stroke();
      }
    }
    draw();
    let t = null;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(draw, 150); });
  }

  /* ------------------------------------------------------------
     Filter rail + legend
     ------------------------------------------------------------ */
  const FILTER_FACET_LABEL = { factions: '阵营', life: '生死', era: '初登场', release: '状态' };
  const FILTER_COLOR = {
    life: { alive: '#34D399', dead: '#F87171', variant: '#FBBF24' },
    era: { classic: '#F59E0B', saga: '#38BDF8', modern: '#A3E635' },
    release: { confirmed: '#34D399', teased: '#22D3EE', unannounced: '#94A3B8' }
  };
  function buildFilterRail() {
    filterRail.innerHTML = `
      <button type="button" class="filter-trigger" id="filterMore" aria-haspopup="dialog" aria-expanded="false" title="按阵营、生死、初登场年代、《复联5》状态筛选（F）">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 7h8M16 7h4M4 17h4M12 17h8"/><circle cx="14" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/></svg>
        <span class="ft-text"><span class="ft-a">筛选</span><span class="ft-b">人物</span></span>
        <span class="f-badge" id="filterBadge" hidden>0</span>
      </button>
      <div class="filter-summary" id="filterSummary" aria-live="polite"></div>
      <button type="button" class="filter-reset" id="filterReset" hidden>清空</button>`;
    filterMoreBtn = $('#filterMore', filterRail);
    filterRail.addEventListener('click', (ev) => {
      if (ev.target.closest('#filterMore')) { toggleFilterPanel(); return; }
      if (ev.target.closest('#filterReset')) { resetFilters(); return; }
      const chip = ev.target.closest('.fa-chip');
      if (chip) removeFacetChip(chip.dataset.facet, chip.dataset.value);
    });
  }
  function activeFilterChips() {
    const f = state.filters;
    const out = [];
    if (f.factions.size !== factionKeys.length) {
      factionKeys.forEach((fid) => {
        if (f.factions.has(fid)) out.push({ facet: 'factions', value: fid, label: FACTIONS[fid].name, color: FACTIONS[fid].color });
      });
    }
    Object.keys(LIFE_STATES).forEach((k) => { if (f.life.has(k)) out.push({ facet: 'life', value: k, label: LIFE_STATES[k].name, color: FILTER_COLOR.life[k] }); });
    DEBUT_ERAS.forEach((e) => { if (f.era.has(e.id)) out.push({ facet: 'era', value: e.id, label: e.label, color: FILTER_COLOR.era[e.id] }); });
    Object.keys(RELEASE_STATES).forEach((k) => { if (f.release.has(k)) out.push({ facet: 'release', value: k, label: RELEASE_STATES[k].name, color: FILTER_COLOR.release[k] }); });
    return out;
  }
  function restoreFocus(el) {
    if (!el) return;
    try { el.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  function updateFilterRail() {
    const chips = activeFilterChips();
    const sum = $('#filterSummary', filterRail);
    const resetBtn = $('#filterReset', filterRail);
    const active = document.activeElement;
    const resetHadFocus = !!(resetBtn && active === resetBtn);
    // Re-rendering the chips replaces the focused node; remember it so keyboard users keep their place.
    let chipIdx = -1;
    let chipKey = null;
    if (sum) {
      const focusedChip = active && active.closest ? active.closest('.fa-chip') : null;
      if (focusedChip && sum.contains(focusedChip)) {
        chipIdx = $$('.fa-chip', sum).indexOf(focusedChip);
        chipKey = { facet: focusedChip.dataset.facet, value: focusedChip.dataset.value };
      }
      sum.innerHTML = chips.length
        ? chips.map((c) => `<button type="button" class="fa-chip" data-facet="${c.facet}" data-value="${esc(c.value)}" style="--c:${c.color || '#94A3B8'}" aria-label="移除筛选条件：${esc(FILTER_FACET_LABEL[c.facet])} ${esc(c.label)}" title="点一下移除这个条件"><span class="fa-k">${FILTER_FACET_LABEL[c.facet]}</span><i></i>${esc(c.label)}<span class="fa-x" aria-hidden="true">×</span></button>`).join('')
        : `<span class="fa-idle">显示全部 ${NODES.length} 人<span class="fa-idle-hint"> · 点「筛选人物」，按阵营、生死、初登场年代、《复联5》状态挑人</span></span>`;
    }
    filterRail.classList.toggle('has-filters', chips.length > 0);
    if (sum) sum.classList.toggle('is-overflow', sum.scrollWidth > sum.clientWidth + 1);
    if (resetBtn) resetBtn.hidden = chips.length === 0;
    if (filterMoreBtn) {
      filterMoreBtn.classList.toggle('is-active', chips.length > 0);
      filterMoreBtn.setAttribute('aria-expanded', state.filterOpen ? 'true' : 'false');
    }
    const bEl = $('#filterBadge', filterRail);
    if (bEl) { bEl.hidden = chips.length === 0; bEl.textContent = String(chips.length); }
    if (chipIdx >= 0 || chipKey) {
      const now = sum ? $$('.fa-chip', sum) : [];
      let target = null;
      if (chipKey) target = now.find((c) => c.dataset.facet === chipKey.facet && c.dataset.value === chipKey.value) || null;
      if (!target && now.length) target = now[Math.min(chipIdx < 0 ? 0 : chipIdx, now.length - 1)];
      restoreFocus(target || filterMoreBtn);
    } else if (resetHadFocus && resetBtn && resetBtn.hidden) {
      restoreFocus(filterMoreBtn);
    }
  }
  function removeFacetChip(facet, value) {
    const f = state.filters;
    if (facet === 'factions') {
      const next = new Set(f.factions);
      next.delete(value);
      if (!next.size || next.size === factionKeys.length) factionKeys.forEach((k) => next.add(k));
      f.factions = next;
    } else if (f[facet]) {
      f[facet].delete(value);
    }
    applyFilters({ fit: true, duration: 460 });
  }
  function buildFilterPanel() {
    const countBy = (fn) => NODES.reduce((acc, n) => { const k = fn(n); acc[k] = (acc[k] || 0) + 1; return acc; }, {});
    const lifeCount = countBy((n) => n.life);
    const eraCount = countBy((n) => n._era);
    const relCount = countBy((n) => n._release);
    const facChips = factionKeys.map((fid) => {
      const f = FACTIONS[fid];
      const count = NODES.filter((n) => n.faction === fid).length;
      return `<button type="button" class="fp-chip" data-facet="factions" data-value="${fid}" style="--c:${f.color}" aria-pressed="false" title="${esc(f.desc)}"><i class="fp-dot"></i>${esc(f.name)}<span class="fp-n">${count}</span></button>`;
    }).join('');
    const lifeColor = { alive: '#34D399', dead: '#F87171', variant: '#FBBF24' };
    const lifeChips = Object.keys(LIFE_STATES).map((k) => `<button type="button" class="fp-chip" data-facet="life" data-value="${k}" style="--c:${lifeColor[k] || '#94A3B8'}" aria-pressed="false" title="${esc(LIFE_STATES[k].desc)}"><i class="fp-dot"></i>${esc(LIFE_STATES[k].name)}<span class="fp-n">${lifeCount[k] || 0}</span></button>`).join('');
    const eraColor = { classic: '#F59E0B', saga: '#38BDF8', modern: '#A3E635' };
    const eraChips = DEBUT_ERAS.map((e) => `<button type="button" class="fp-chip" data-facet="era" data-value="${e.id}" style="--c:${eraColor[e.id] || '#94A3B8'}" aria-pressed="false" title="初登场作品在 ${e.label} 年间"><i class="fp-dot"></i><span class="fp-yr">${e.label}</span>${esc(e.name)}<span class="fp-n">${eraCount[e.id] || 0}</span></button>`).join('');
    const relColor = { confirmed: '#34D399', teased: '#22D3EE', unannounced: '#94A3B8' };
    const relChips = Object.keys(RELEASE_STATES).map((k) => `<button type="button" class="fp-chip" data-facet="release" data-value="${k}" style="--c:${relColor[k] || '#94A3B8'}" aria-pressed="false" title="${esc(RELEASE_STATES[k].desc)}"><i class="fp-dot"></i>${esc(RELEASE_STATES[k].name)}<span class="fp-n">${relCount[k] || 0}</span></button>`).join('');
    filterScroll.innerHTML = `
      <div class="fp-section" data-fp-section="factions">
        <div class="fp-title">阵营 / 团队<span>可多选，不选 = 全部</span></div>
        <div class="fp-chips"><button type="button" class="fp-chip fp-any" data-facet="factions" data-value="__all">不限</button>${facChips}</div>
        <div class="fp-note">初代复仇者就是 2012《复联1》初代六人里的四位；娜塔莎（初代黑寡妇）、鹰眼不在本片阵容，所以没进图谱。佩姬是神盾局的人，不算复仇者；雷神、浩克仍算初代，山姆（猎鹰、现任美国队长）那队才是“现役复仇者”。</div>
      </div>
      <div class="fp-section" data-fp-section="life">
        <div class="fp-title">谁死谁活着<span>可多选</span></div>
        <div class="fp-chips"><button type="button" class="fp-chip fp-any" data-facet="life" data-value="__all">不限</button>${lifeChips}</div>
        <div class="fp-note">已牺牲：钢铁侠（托尼·斯塔克，《复联4》打响指）。变体存活：卡魔拉（原版死在《复联3》，活着的是 2014 年穿越来的变体）。其余 33 人都活着。</div>
      </div>
      <div class="fp-section" data-fp-section="era">
        <div class="fp-title">初登场年代<span>按第一次露面的作品年份</span></div>
        <div class="fp-chips"><button type="button" class="fp-chip fp-any" data-facet="era" data-value="__all">不限</button>${eraChips}</div>
      </div>
      <div class="fp-section" data-fp-section="release">
        <div class="fp-title">《复联5》状态<span>可多选</span></div>
        <div class="fp-chips"><button type="button" class="fp-chip fp-any" data-facet="release" data-value="__all">不限</button>${relChips}</div>
      </div>`;
    filterScroll.addEventListener('click', (ev) => {
      const chip = ev.target.closest('.fp-chip');
      if (!chip) return;
      toggleFacetChip(chip.dataset.facet, chip.dataset.value);
    });
  }
  function toggleFacetChip(facet, value) {
    const f = state.filters;
    if (facet === 'factions') {
      if (value === '__all') {
        f.factions = new Set(factionKeys);
      } else {
        const next = new Set(f.factions);
        if (next.size === factionKeys.length) { next.clear(); next.add(value); }
        else if (next.has(value)) {
          next.delete(value);
          if (!next.size) factionKeys.forEach((k) => next.add(k));
        } else next.add(value);
        f.factions = next;
      }
    } else if (facet === 'life' || facet === 'era' || facet === 'release') {
      if (value === '__all') f[facet] = new Set();
      else {
        const next = new Set(f[facet]);
        if (next.has(value)) next.delete(value); else next.add(value);
        f[facet] = next;
      }
    }
    const facetValue = facet === 'factions' ? ((FACTIONS[value] || {}).name)
      : facet === 'life' ? ((LIFE_STATES[value] || {}).name)
      : facet === 'era' ? (((DEBUT_ERAS.find((x) => x.id === value) || {}).name))
      : ((RELEASE_STATES[value] || {}).name);
    track('filter', { value: facet + ':' + value, name: FILTER_FACET_LABEL[facet] + ' · ' + (facetValue || (value === '__all' ? '全部' : value)) });
    applyFilters({ fit: true, duration: 460 });
  }
  function updateFilterPanel() {
    if (!filterPanel || !filterScroll) return;
    const f = state.filters;
    const sectOn = {
      factions: f.factions.size !== factionKeys.length,
      life: f.life.size > 0,
      era: f.era.size > 0,
      release: f.release.size > 0
    };
    $$('.fp-chip', filterScroll).forEach((chip) => {
      const facet = chip.dataset.facet, val = chip.dataset.value;
      let on;
      if (val === '__all') on = !sectOn[facet];
      else if (facet === 'factions') on = sectOn.factions && f.factions.has(val);
      else on = f[facet].has(val);
      chip.classList.toggle('is-on', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const vNodes = NODES.filter(isNodeVisible).length;
    const vEdges = edges.filter(isEdgeVisible).length;
    if (filterResultEl) {
      filterResultEl.innerHTML = vNodes
        ? `命中 <b>${vNodes}</b> / ${NODES.length} 人 · ${vEdges} 条关系`
        : '没有符合条件的人物，换个组合试试';
    }
    if (filterClearBtn) filterClearBtn.disabled = !isFilteredState();
  }
  function positionFilterPanel() {
    if (!filterPanel) return;
    if (isMobileLayout()) { filterPanel.style.top = ''; filterPanel.style.maxHeight = ''; return; }
    const top = Math.round(getHeaderBottom() + 6);
    filterPanel.style.top = top + 'px';
    filterPanel.style.maxHeight = Math.max(220, window.innerHeight - top - 20) + 'px';
  }
  function openFilterPanel() {
    if (state.filterOpen) return;
    dismissHint();
    if (state.drawerOpen || state.selected) closeDrawer({ restoreFocus: false });
    state.filterOpen = true;
    closeSearch();
    if (state.legendOpen) closeLegend();
    hideHoverCard();
    track('filter_open');
    updateFilterPanel();
    filterPanel.hidden = false;
    positionFilterPanel();
    if (isMobileLayout() && filterBackdrop) filterBackdrop.hidden = false;
    document.body.classList.add('filter-open');
    updateFilterRail();
    restoreFocus(filterPanel);
  }
  function closeFilterPanel(opts = {}) {
    if (!state.filterOpen) return;
    const hadFocus = filterPanel.contains(document.activeElement);
    state.filterOpen = false;
    filterPanel.hidden = true;
    if (filterBackdrop) filterBackdrop.hidden = true;
    document.body.classList.remove('filter-open');
    if (filterMoreBtn) filterMoreBtn.setAttribute('aria-expanded', 'false');
    updateFilterRail();
    if (hadFocus) restoreFocus(filterMoreBtn);
    if (opts.refit !== false && !isMobile() && !state.selected) {
      fitToVisible(new Set(NODES.filter(isNodeVisible).map((n) => n.id)), { duration: 380 });
    }
  }
  function toggleFilterPanel() {
    if (state.filterOpen) closeFilterPanel(); else openFilterPanel();
  }
  function resetFilters(opts = {}) {
    track('filter_reset');
    state.filters = createDefaultFilters();
    applyFilters({ fit: opts.fit !== false, duration: opts.duration ?? 560 });
  }
  function buildLegend() {
    const factionsHTML = factionKeys.map((fid) => {
      const f = FACTIONS[fid];
      const count = NODES.filter((n) => n.faction === fid).length;
      return `<div class="legend-faction" style="--c:${f.color}"><span class="lf-dot"></span><span class="lf-main"><span class="lf-top"><span class="lf-name">${esc(f.name)}</span><span class="lf-count">${count} 人</span></span><span class="lf-desc">${esc(f.desc)}</span></span></div>`;
    }).join('');
    const typesHTML = Object.keys(RELATION_TYPES).map((k) => {
      const t = RELATION_TYPES[k];
      return `<span class="legend-line" style="--c:${t.color}"><i></i>${esc(t.name)}</span>`;
    }).join('');
    legendBody.innerHTML = `<div class="legend-sub">阵营 / 团队</div><div class="legend-factions">${factionsHTML}</div>
      <div class="legend-sub">人物标记</div>
      <div class="legend-marks">
        <div class="legend-mark"><span class="lm-badge is-dead" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 3v10M5 6h6"/></svg></span>已牺牲：钢铁侠（头像角上带 † 标记）</div>
        <div class="legend-mark"><span class="lm-badge is-variant" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 8a4.5 4.5 0 1 1-1.5-3.4"/><path d="M12.8 2.6v2.6h-2.6"/></svg></span>变体存活：卡魔拉（原版已死，活着的是变体）</div>
        <div class="legend-mark legend-mark-note">没标记 = 活着。每个人的档案里都写明初登场电影、生死状态和所属阵营。</div>
      </div>
      <div class="legend-sub">连线关系类型</div><div class="legend-lines">${typesHTML}</div>`;
  }

  /* ------------------------------------------------------------
     View rect / zoom helpers
     ------------------------------------------------------------ */
  function getHeaderBottom() {
    const r = filterRail.getBoundingClientRect();
    const bottom = r.height ? r.bottom : 128;
    return bottom + 8;
  }
  function getViewRect() {
    const W = window.innerWidth, H = window.innerHeight;
    const top = getHeaderBottom();
    if (state.drawerOpen) {
      if (isMobile()) {
        const sheetH = drawerEl.offsetHeight || Math.round(H * 0.6);
        const bottom = H - sheetH - 22;
        return { x: 10, y: top, w: Math.max(180, W - 20), h: Math.max(110, bottom - top) };
      }
      const rightSpace = (drawerEl.offsetWidth || 432) + 18 + 18 + 12;
      return { x: 0, y: top, w: Math.max(320, W - rightSpace), h: Math.max(180, H - top - 62) };
    }
    if (state.filterOpen && !isMobile()) {
      const panelW = (filterPanel && filterPanel.offsetWidth) || 440;
      const rightSpace = panelW + 16 + 20;
      return { x: 0, y: top, w: Math.max(320, W - rightSpace), h: Math.max(180, H - top - 62) };
    }
    return { x: 0, y: top, w: W, h: Math.max(180, H - top - 56) };
  }
  function applyZoom(transform, duration = 650) {
    if (!zoom) return;
    const k = clamp(transform.k, 0.26, 2.8);
    const safe = d3.zoomIdentity.translate(transform.x, transform.y).scale(k);
    const dur = prefersReduced ? 0 : duration;
    svg.interrupt();
    if (dur > 0) {
      svg.transition().duration(dur).ease(d3.easeCubicInOut).call(zoom.transform, safe);
    } else {
      svg.call(zoom.transform, safe);
    }
  }
  function panToWorld(wx, wy, k, duration = 700) {
    const rect = getViewRect();
    const fx = state.drawerOpen && !isMobileLayout() ? 0.618 : 0.5;
    const sx = rect.x + rect.w * fx;
    const sy = rect.y + rect.h * 0.5;
    applyZoom(d3.zoomIdentity.translate(sx, sy).scale(k).translate(-wx, -wy), duration);
  }
  function panToNode(n, opts = {}) {
    const t = currentTransform || d3.zoomIdentity;
    let k = t.k;
    if (k < 0.62) k = 0.8;
    else if (k > 1.45) k = 1.15;
    panToWorld(n.x, n.y, k, opts.duration ?? 700);
  }
  function panToEdge(e, opts = {}) {
    const s = nodeById.get(endId(e.source));
    const t = nodeById.get(endId(e.target));
    if (!s || !t) return;
    const rect = getViewRect();
    const cx = (s.x + t.x) / 2, cy = (s.y + t.y) / 2;
    const w = Math.abs(s.x - t.x) + s.r + t.r + 140;
    const h = Math.abs(s.y - t.y) + s.r + t.r + 160;
    const k = clamp(Math.min(rect.w / w, rect.h / h), 0.58, 1.08);
    panToWorld(cx, cy, k, opts.duration ?? 680);
  }
  function fitToVisible(ids, opts = {}) {
    const list = NODES.filter((n) => ids.has(n.id));
    if (!list.length) return;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    list.forEach((n) => {
      const half = Math.max(n.r + 8, n._labelHalf + 6);
      minX = Math.min(minX, n.x - half);
      maxX = Math.max(maxX, n.x + half);
      minY = Math.min(minY, n.y - n.r - 10);
      maxY = Math.max(maxY, n.y + n.r + 28);
    });
    const rect = getViewRect();
    const mob = isMobile();
    const land = layoutMode === 'landscape';
    const px = mob ? 16 : (land ? 10 : 34);
    const topPad = mob ? 12 : (land ? 4 : 16);
    const bottomPad = mob ? 52 : (land ? 6 : 44);
    const availW = Math.max(120, rect.w - px * 2);
    const availH = Math.max(100, rect.h - topPad - bottomPad);
    const bw = Math.max(1, maxX - minX), bh = Math.max(1, maxY - minY);
    const minK = land ? 0.42 : (mob ? 0.27 : 0.4);
    const maxK = mob ? 1.15 : (land ? 1.15 : 1.28);
    const k = clamp(Math.min(availW / bw, availH / bh), minK, maxK);
    const tx = rect.x + px + (availW - bw * k) / 2 - minX * k;
    const ty = rect.y + topPad + (availH - bh * k) / 2 - minY * k;
    applyZoom(d3.zoomIdentity.translate(tx, ty).scale(k), opts.duration ?? 650);
  }
  function zoomBy(factor) {
    dismissHint();
    if (!zoom) return;
    const dur = prefersReduced ? 0 : 360;
    svg.interrupt();
    if (dur > 0) {
      svg.transition().duration(dur).ease(d3.easeCubicOut).call(zoom.scaleBy, factor);
    } else {
      svg.call(zoom.scaleBy, factor);
    }
  }

  /* ------------------------------------------------------------
     Graph construction & simulation
     ------------------------------------------------------------ */
  function addRadialGradient(defs, id, attrs, stops) {
    const g = defs.append('radialGradient').attr('id', id);
    Object.keys(attrs).forEach((k) => g.attr(k, attrs[k]));
    stops.forEach((s) => {
      g.append('stop').attr('offset', s[0]).attr('stop-color', s[1]).attr('stop-opacity', s[2] == null ? 1 : s[2]);
    });
  }

  function homeForceStrength(d) {
    if (isMobileLayout()) return 0.9;
    return d.id === 'doom' ? 0.56 : 0.46;
  }
  function configureSimulationForces() {
    if (!simulation) return;
    const mob = isMobileLayout();
    simulation
      .force('link', d3.forceLink(edges).id((d) => d.id)
        .distance((e) => {
          const s = nodeById.get(endId(e.source)), t = nodeById.get(endId(e.target));
          if (mob) return 72;
          return s.faction === t.faction ? 96 : 138;
        })
        .strength(mob ? 0.012 : 0.03))
      .force('charge', d3.forceManyBody()
        .strength((d) => mob ? -22 : (d.tier === 1 ? -200 : -140))
        .distanceMax(mob ? 180 : 320))
      .force('collide', d3.forceCollide()
        .radius((d) => d.r + (mob ? 6 : 23))
        .strength(1).iterations(2))
      .force('x', d3.forceX((d) => homeFor(d).x).strength(homeForceStrength))
      .force('y', d3.forceY((d) => homeFor(d).y).strength(homeForceStrength));
  }
  function updateHitRadii() {
    if (!nodeSel) return;
    const k = currentTransform ? currentTransform.k : 1;
    nodeSel.select('.node-hit').attr('r', (d) => {
      if (!isMobileLayout()) return d.r + 15;
      return Math.max(d.r + 8, 22 / k);
    });
  }
  function labelYOffset(n) {
    if (isMobileLayout()) return n.tier === 1 ? 20 : 19;
    return n.tier === 1 ? 23 : 22;
  }
  function relayoutForMode() {
    const nextMode = layoutName();
    const changed = nextMode !== layoutMode;
    layoutMode = nextMode;
    if (changed && aurasLayer) {
      aurasLayer.selectAll('.aura').each(function () {
        const v = factionVisual(this.getAttribute('data-faction'));
        d3.select(this)
          .attr('cx', v.anchor.x).attr('cy', v.anchor.y)
          .attr('rx', v.aura.rx).attr('ry', v.aura.ry);
      });
    }
    if (changed && nodeSel) {
      NODES.forEach((n) => { n._labelHalf = nodeLabelHalf(n); });
      nodeSel.select('.node-label')
        .text((d) => labelFor(d))
        .attr('y', (d) => d.r + labelYOffset(d));
      updateHitRadii();
    }
    if (changed && simulation) {
      configureSimulationForces();
      simulation.alphaTarget(0).alpha(1);
      NODES.forEach((n) => {
        const h = homeFor(n);
        n.fx = null; n.fy = null;
        n.x = h.x; n.y = h.y;
        n.vx = 0; n.vy = 0;
      });
      for (let i = 0; i < 360; i++) simulation.tick();
      simulation.stop();
      renderTick();
    }
    if (changed) {
      closeSearch();
      closeLegend();
      if (state.filterOpen) closeFilterPanel({ refit: false });
      hideHoverCard();
      state.hover = null;
      if (isMobile()) setSheetExpanded(false, { repan: false });
      else { state.sheetExpanded = false; drawerEl.classList.remove('is-expanded'); }
      updateSpotlight();
    }
    return changed;
  }

  function initGraph() {
    svg = d3.select(svgEl);
    const defs = svg.append('defs');

    factionKeys.forEach((fid) => {
      const f = FACTIONS[fid];
      addRadialGradient(defs, `core-${fid}`, { cx: '34%', cy: '28%', r: '84%' }, [[0, f.light, 1], [0.44, f.color, 1], [1, f.deep, 1]]);
      addRadialGradient(defs, `halo-${fid}`, { cx: '50%', cy: '50%', r: '50%' }, [[0, f.color, 0.46], [0.52, f.color, 0.15], [1, f.color, 0]]);
      addRadialGradient(defs, `aura-${fid}`, { cx: '50%', cy: '50%', r: '50%' }, [[0, f.color, 0.17], [0.56, f.color, 0.055], [1, f.color, 0]]);
    });

    edges.forEach((e, i) => {
      const s = nodeById.get(endId(e.source)), t = nodeById.get(endId(e.target));
      const gid = `eg-${i}`;
      const sh = homeFor(s), th = homeFor(t);
      const g = defs.append('linearGradient').attr('id', gid).attr('gradientUnits', 'userSpaceOnUse')
        .attr('x1', sh.x).attr('y1', sh.y).attr('x2', th.x).attr('y2', th.y);
      g.append('stop').attr('offset', '0%').attr('stop-color', FACTIONS[s.faction].color);
      g.append('stop').attr('offset', '100%').attr('stop-color', FACTIONS[t.faction].color);
      edgeGradById.set(e.id, g);
    });

    viewport = svg.append('g').attr('class', 'viewport');
    aurasLayer = viewport.append('g').attr('class', 'auras');
    const edgeLinesLayer = viewport.append('g').attr('class', 'edge-lines');
    edgeLabelsLayer = viewport.append('g').attr('class', 'edge-labels');
    const nodesLayer = viewport.append('g').attr('class', 'nodes');

    // Auras
    aurasLayer.selectAll('ellipse.aura')
      .data(factionKeys.map((fid) => Object.assign({ fid }, factionVisual(fid))))
      .join('ellipse')
      .attr('class', 'aura')
      .attr('data-faction', (d) => d.fid)
      .attr('cx', (d) => d.anchor.x)
      .attr('cy', (d) => d.anchor.y)
      .attr('rx', (d) => d.aura.rx)
      .attr('ry', (d) => d.aura.ry)
      .attr('fill', (d) => `url(#aura-${d.fid})`);

    // Node prep + circular photo clips
    NODES.forEach((n) => {
      const h = homeFor(n);
      n.x = h.x;
      n.y = h.y;
      n.vx = 0;
      n.vy = 0;
      n.fx = null;
      n.fy = null;
      n._labelHalf = nodeLabelHalf(n);
      defs.append('clipPath').attr('id', `clip-${n.id}`)
        .append('circle').attr('r', n.r);
    });
    edges.forEach((e, i) => {
      e.index = i;
      e.curve = (i % 2 === 0 ? 1 : -1) * (7 + (i % 5) * 2.2);
      e._labelW = labelWidthFor(e.label);
      e._active = false;
      e._mx = 0;
      e._my = 0;
    });

    // Force layout: hand-tuned homes hold the composition, forces add organic breathing room
    simulation = d3.forceSimulation(NODES)
      .alphaDecay(0.03)
      .velocityDecay(0.4)
      .stop();
    configureSimulationForces();
    for (let i = 0; i < 360; i++) simulation.tick();

    // Edges (lines layer)
    const edgeLines = edgeLinesLayer.selectAll('g.edge-line').data(edges).join('g')
      .attr('class', 'edge edge-line')
      .attr('data-edge', (d) => d.id);
    edgeLines.append('path').attr('class', 'edge-base').attr('stroke', (d) => `url(#${'eg-' + d.index})`);
    edgeLines.append('path').attr('class', 'edge-flow').attr('stroke', (d) => `url(#${'eg-' + d.index})`);
    edgeLines.append('path').attr('class', 'edge-hit');
    edgeLines.each(function (d) {
      const g = d3.select(this);
      edgeLineById.set(d.id, {
        line: g,
        base: g.select('.edge-base'),
        flow: g.select('.edge-flow'),
        hit: g.select('.edge-hit')
      });
    });

    // Edge labels (separate layer so lines never cover pills)
    labelSel = edgeLabelsLayer.selectAll('g.edge-label').data(edges).join('g')
      .attr('class', 'edge edge-label')
      .attr('data-edge', (d) => d.id);
    labelSel.append('rect')
      .attr('y', -12).attr('height', 24).attr('rx', 12)
      .attr('width', (d) => d._labelW).attr('x', (d) => -d._labelW / 2)
      .attr('stroke', (d) => (RELATION_TYPES[d.type] || RELATION_TYPES.ally).color)
      .attr('stroke-opacity', 0.46);
    labelSel.append('circle')
      .attr('cx', (d) => -d._labelW / 2 + 12.5).attr('cy', 0).attr('r', 3)
      .attr('fill', (d) => (RELATION_TYPES[d.type] || RELATION_TYPES.ally).color);
    labelSel.append('text')
      .attr('x', (d) => -d._labelW / 2 + 21).attr('y', 4.2)
      .text((d) => d.label);
    labelSel.each(function (d) { labelPosById.set(d.id, d3.select(this)); });

    // Nodes
    nodeSel = nodesLayer.selectAll('g.node').data(NODES).join('g')
      .attr('class', (d) => `node tier-${d.tier}${d.life !== 'alive' ? ' is-life-' + d.life : ''}`)
      .attr('data-id', (d) => d.id)
      .attr('tabindex', 0)
      .attr('role', 'button')
      .attr('aria-label', (d) => `${d.shortName}，${d.role}，${FACTIONS[d.faction].name}，${lifeOf(d).name}，初登场${debutText(d)}。按回车查看详情`)
      .style('--c', (d) => FACTIONS[d.faction].color);
    nodeSel.append('circle').attr('class', 'node-hit').attr('r', (d) => d.r + 15);
    updateHitRadii();
    const body = nodeSel.append('g').attr('class', 'node-body');
    body.append('circle').attr('class', 'node-halo').attr('r', (d) => +(d.r * 2.04).toFixed(1)).attr('fill', (d) => `url(#halo-${d.faction})`);
    body.append('circle').attr('class', 'node-orbit')
      .attr('r', (d) => d.r + (d.tier === 1 ? 9 : 7))
      .attr('stroke', (d) => FACTIONS[d.faction].color)
      .attr('stroke-dasharray', (d) => (d.tier === 1 ? '2.5 7' : '2 8'));
    body.append('circle').attr('class', 'node-ring')
      .attr('r', (d) => d.r + 3.6)
      .attr('stroke', (d) => FACTIONS[d.faction].color);
    body.append('circle').attr('class', 'node-core')
      .attr('r', (d) => d.r)
      .attr('fill', (d) => `url(#core-${d.faction})`);
    body.filter((d) => !!avatarSrc(d)).append('image')
      .attr('class', 'node-photo')
      .attr('href', (d) => avatarSrc(d))
      .attr('x', (d) => -d.r).attr('y', (d) => -d.r)
      .attr('width', (d) => d.r * 2).attr('height', (d) => d.r * 2)
      .attr('preserveAspectRatio', 'xMidYMid slice')
      .attr('clip-path', (d) => `url(#clip-${d.id})`);
    body.filter((d) => !avatarSrc(d)).append('g').attr('class', 'node-glyph')
      .attr('fill', 'none').attr('stroke', 'currentColor').attr('stroke-width', 1.85)
      .attr('stroke-linecap', 'round').attr('stroke-linejoin', 'round')
      .attr('transform', (d) => {
        const s = +(d.r * 0.86).toFixed(2);
        return `translate(${(-s / 2).toFixed(2)},${(-s / 2).toFixed(2)}) scale(${(s / 24).toFixed(4)})`;
      })
      .each(function (d) { this.innerHTML = ICONS[d.icon] || ''; });
    nodeSel.append('text').attr('class', 'node-label')
      .attr('y', (d) => d.r + labelYOffset(d))
      .text((d) => labelFor(d));

    // Life markers: dead gets a red cross badge, variant gets an amber cycle badge
    const lifeBadge = nodeSel.filter((d) => d.life !== 'alive').append('g')
      .attr('class', (d) => `node-life-badge is-${d.life}`)
      .attr('transform', (d) => `translate(${(d.r * 0.72).toFixed(1)},${(-d.r * 0.72).toFixed(1)})`);
    lifeBadge.append('title').text((d) => (d.life === 'dead' ? '已牺牲' : '变体存活（原版已牺牲）'));
    lifeBadge.append('circle').attr('r', 9.5);
    lifeBadge.append('path')
      .attr('fill', 'none').attr('stroke', 'currentColor')
      .attr('stroke-width', 1.9).attr('stroke-linecap', 'round').attr('stroke-linejoin', 'round')
      .attr('d', (d) => d.life === 'dead' ? 'M-3.4 0H3.4M0 -3.4V3.4' : 'M3.3 -1.4A3.5 3.5 0 1 0 3.8 1.5M3.9 -3.5V-1.2H1.6');

    // Hover / click / keyboard on nodes
    nodeSel
      .on('pointerenter', function (event, d) {
        if (state.dragging || event.pointerType === 'touch') return;
        setHover({ kind: 'node', id: d.id });
        if (!state.selected) showHoverCard(d, event);
      })
      .on('pointermove', function (event, d) {
        if (event.pointerType === 'touch') return;
        if (!state.selected && state.hover && state.hover.kind === 'node' && state.hover.id === d.id) moveHoverCard(event);
      })
      .on('pointerleave', function (event, d) {
        if (event.pointerType === 'touch') return;
        if (state.hover && state.hover.kind === 'node' && state.hover.id === d.id) {
          clearHover();
          hideHoverCard();
        }
      })
      .on('click', function (event, d) {
        event.stopPropagation();
        if (performance.now() - state.lastDragEnd < 220 || state.pointerMoved) return;
        selectNode(d.id, { trigger: this });
      })
      .on('keydown', function (event, d) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          event.stopPropagation();
          selectNode(d.id, { trigger: this });
        }
      });

    // Pointer events on edges
    edgeLines.select('.edge-hit')
      .on('pointerenter', function (event, d) {
        if (state.dragging || event.pointerType === 'touch') return;
        setHover({ kind: 'edge', id: d.id });
        hideHoverCard();
      })
      .on('pointerleave', function (event, d) {
        if (event.pointerType === 'touch') return;
        if (state.hover && state.hover.kind === 'edge' && state.hover.id === d.id) clearHover();
      })
      .on('click', function (event, d) {
        event.stopPropagation();
        if (performance.now() - state.lastDragEnd < 220 || state.pointerMoved) return;
        selectEdge(d.id);
      });

    // Drag nodes
    const dragBehavior = d3.drag()
      .clickDistance(isTouchOnly() ? 9 : 5)
      .on('start', function (event, d) {
        state.dragging = true;
        d._dragDx = d.x - event.x;
        d._dragDy = d.y - event.y;
        d._dragMoved = false;
        hideHoverCard();
        svgEl.classList.remove('is-panning');
      })
      .on('drag', function (event, d) {
        if (!d._dragMoved) {
          d._dragMoved = true;
          simulation.alphaTarget(0.18).alpha(Math.max(simulation.alpha(), 0.18)).restart();
        }
        d.fx = event.x + (d._dragDx || 0);
        d.fy = event.y + (d._dragDy || 0);
      })
      .on('end', function (event, d) {
        if (d._dragMoved) {
          simulation.alphaTarget(0);
          d.fx = event.x + (d._dragDx || 0);
          d.fy = event.y + (d._dragDy || 0);
          state.lastDragEnd = performance.now();
        }
        state.dragging = false;
        hideHoverCard();
      });
    nodeSel.call(dragBehavior);

    // Zoom / pan
    zoom = d3.zoom()
      .scaleExtent([0.26, 2.8])
      .extent(() => {
        const r = getViewRect();
        return [[r.x + 6, r.y + 6], [r.x + r.w - 6, r.y + r.h - 6]];
      })
      .on('start', (event) => {
        if (event.sourceEvent && event.sourceEvent.type === 'mousedown') hideHoverCard();
      })
      .on('zoom', (event) => {
        currentTransform = event.transform;
        viewport.attr('transform', event.transform);
        const se = event.sourceEvent;
        svgEl.classList.toggle('is-panning', !!(se && se.type === 'mousemove' && se.buttons === 1));
      })
      .on('end', () => {
        svgEl.classList.remove('is-panning');
        updateHitRadii();
        if (isMobileLayout() && state.selected && state.selected.kind === 'edge' && !state.hover) layoutEdgeLabels();
      });
    svg.call(zoom).on('dblclick.zoom', null);
    currentTransform = d3.zoomIdentity;

    // Blank click
    svg.on('click', function () {
      if (state.pointerMoved) return;
      if (performance.now() - state.lastDragEnd < 200) return;
      if (state.selected || state.drawerOpen) { closeDrawer({ restoreFocus: !isTouchOnly() }); return; }
      if (state.searchOpen) closeSearch();
      if (state.legendOpen) closeLegend();
    });

    simulation.on('tick', renderTick);
    renderTick();
    currentTransform = d3.zoomTransform(svgEl);
  }

  function renderTick() {
    if (!nodeSel) return;
    nodeSel.attr('transform', (d) => `translate(${d.x.toFixed(2)},${d.y.toFixed(2)})`);
    edges.forEach((e) => {
      const s = nodeById.get(endId(e.source));
      const t = nodeById.get(endId(e.target));
      if (!s || !t) return;
      const dx = t.x - s.x, dy = t.y - s.y;
      const dist = Math.hypot(dx, dy) || 1;
      const nx = -dy / dist, ny = dx / dist;
      const bend = e.curve * clamp(dist / 150, 0.45, 1.35);
      const cx = (s.x + t.x) / 2 + nx * bend;
      const cy = (s.y + t.y) / 2 + ny * bend;
      const d = `M${s.x.toFixed(2)},${s.y.toFixed(2)} Q${cx.toFixed(2)},${cy.toFixed(2)} ${t.x.toFixed(2)},${t.y.toFixed(2)}`;
      e._mx = 0.25 * s.x + 0.5 * cx + 0.25 * t.x;
      e._my = 0.25 * s.y + 0.5 * cy + 0.25 * t.y;
      const rec = edgeLineById.get(e.id);
      if (rec) {
        rec.base.attr('d', d);
        rec.flow.attr('d', d);
        rec.hit.attr('d', d);
      }
      const grad = edgeGradById.get(e.id);
      if (grad) grad.attr('x1', s.x).attr('y1', s.y).attr('x2', t.x).attr('y2', t.y);
    });
    layoutEdgeLabels();
  }

  function rectsIntersect(a, b, pad) {
    return a.x1 < b.x2 + pad && a.x2 > b.x1 - pad && a.y1 < b.y2 + pad && a.y2 > b.y1 - pad;
  }
  function layoutEdgeLabels() {
    if (!labelPosById.size) return;
    const active = edges.filter((e) => e._active && isEdgeVisible(e));
    if (!active.length) return;
    if (isMobileLayout()) {
      // Phones get one screen-sized pill, clamped to the visible canvas strip
      const rect = getViewRect();
      const t = currentTransform || d3.zoomIdentity;
      const k = t.k || 1;
      const inv = 0.92 / k;
      active.forEach((e) => {
        const sel = labelPosById.get(e.id);
        if (!sel) return;
        const sw = e._labelW * 0.92, sh = 24 * 0.92;
        let sx = t.applyX(e._mx), sy = t.applyY(e._my);
        sx = (rect.w < sw + 16) ? rect.x + rect.w / 2 : clamp(sx, rect.x + sw / 2 + 8, rect.x + rect.w - sw / 2 - 8);
        sy = clamp(sy, rect.y + sh / 2 + 4, rect.y + rect.h - sh / 2 - 4);
        const wx = (sx - t.x) / k, wy = (sy - t.y) / k;
        sel.attr('transform', `translate(${wx.toFixed(2)},${wy.toFixed(2)}) scale(${inv.toFixed(4)})`);
      });
      return;
    }
    const nodeBoxes = [];
    NODES.forEach((n) => {
      if (!isNodeVisible(n)) return;
      const half = Math.max(n.r + 5, n._labelHalf) + 4;
      nodeBoxes.push({ x1: n.x - half, x2: n.x + half, y1: n.y - n.r - 8, y2: n.y + n.r + 25 });
    });
    const placed = [];
    const H = 24;
    active.sort((a, b) => a.index - b.index);
    active.forEach((e) => {
      const sel = labelPosById.get(e.id);
      if (!sel) return;
      const w = e._labelW;
      const candidates = [
        [0, 0], [0, -28], [0, 28], [-0.62, 0], [0.62, 0],
        [-0.62, -28], [0.62, -28], [-0.62, 28], [0.62, 28],
        [0, -56], [0, 56], [-1.02, 0], [1.02, 0],
        [-0.62, -56], [0.62, -56], [-0.62, 56], [0.62, 56],
        [0, -84], [0, 84], [-1.02, -28], [1.02, -28], [-1.02, 28], [1.02, 28],
        [0, -110], [0, 110], [-0.62, -84], [0.62, -84], [-0.62, 84], [0.62, 84],
        [0, -136], [0, 136], [-1.02, -56], [1.02, -56], [-1.02, 56], [1.02, 56],
        [0, -162], [0, 162], [-0.62, -110], [0.62, -110], [-0.62, 110], [0.62, 110],
        [0, -188], [0, 188], [-1.02, -84], [1.02, -84], [-1.02, 84], [1.02, 84],
        [0, -214], [0, 214], [-1.32, 0], [1.32, 0], [-1.32, -28], [1.32, -28], [-1.32, 28], [1.32, 28]
      ];
      let chosen = null;
      for (let ci = 0; ci < candidates.length; ci++) {
        const cx = e._mx + candidates[ci][0] * w;
        const cy = e._my + candidates[ci][1];
        const r = { x1: cx - w / 2, x2: cx + w / 2, y1: cy - H / 2, y2: cy + H / 2 };
        let hit = false;
        for (let i = 0; i < nodeBoxes.length; i++) { if (rectsIntersect(r, nodeBoxes[i], 2)) { hit = true; break; } }
        if (!hit) for (let i = 0; i < placed.length; i++) { if (rectsIntersect(r, placed[i], 5)) { hit = true; break; } }
        if (!hit) { chosen = { x: cx, y: cy, r }; break; }
      }
      if (!chosen) {
        const cy = e._my;
        chosen = { x: e._mx, y: cy, r: { x1: e._mx - w / 2, x2: e._mx + w / 2, y1: cy - H / 2, y2: cy + H / 2 } };
      }
      placed.push(chosen.r);
      sel.attr('transform', `translate(${chosen.x.toFixed(1)},${chosen.y.toFixed(1)})`);
    });
  }

  /* ------------------------------------------------------------
     Spotlight (hover + selection) states
     ------------------------------------------------------------ */
  function setHover(target) {
    state.hover = target;
    updateSpotlight();
  }
  function clearHover() {
    state.hover = null;
    updateSpotlight();
  }
  function updateSpotlight() {
    if (!nodeSel) return;
    const focus = state.hover || state.selected;
    nodeSel
      .classed('is-active', false).classed('is-neighbor', false)
      .classed('is-dim', false).classed('is-selected', false);
    edgeLineById.forEach((rec) => rec.line.classed('is-active', false).classed('is-dim', false).classed('is-selected', false));
    labelPosById.forEach((l) => l.classed('is-active', false).classed('is-dim', false));
    edges.forEach((e) => { e._active = false; });

    if (!focus) {
      svgEl.classList.remove('has-focus');
      if (edgeLabelsLayer) edgeLabelsLayer.classed('is-suppressed', false);
      layoutEdgeLabels();
      return;
    }
    svgEl.classList.add('has-focus');
    if (edgeLabelsLayer) edgeLabelsLayer.classed('is-suppressed', isMobileLayout() && focus.kind === 'node');
    const selKind = (state.hover || !state.selected) ? null : state.selected.kind;

    if (focus.kind === 'node') {
      const center = nodeById.get(focus.id);
      if (!center) { state.hover = null; state.selected = null; svgEl.classList.remove('has-focus'); layoutEdgeLabels(); return; }
      const neighbors = new Set();
      const activeEdgeIds = new Set();
      edges.forEach((e) => {
        const s = endId(e.source), t = endId(e.target);
        if (s === center.id || t === center.id) {
          activeEdgeIds.add(e.id);
          neighbors.add(s === center.id ? t : s);
        }
      });
      nodeSel
        .classed('is-active', (d) => d.id === center.id)
        .classed('is-neighbor', (d) => neighbors.has(d.id))
        .classed('is-dim', (d) => d.id !== center.id && !neighbors.has(d.id))
        .classed('is-selected', (d) => d.id === center.id && selKind === 'node');
      edges.forEach((e) => {
        const on = activeEdgeIds.has(e.id);
        e._active = on;
        edgeLineById.get(e.id).line.classed('is-active', on).classed('is-dim', !on).classed('is-selected', false);
        labelPosById.get(e.id).classed('is-active', on).classed('is-dim', !on);
      });
    } else if (focus.kind === 'edge') {
      const edge = edgeById.get(focus.id);
      if (!edge) { state.hover = null; state.selected = null; svgEl.classList.remove('has-focus'); layoutEdgeLabels(); return; }
      const s = endId(edge.source), t = endId(edge.target);
      nodeSel
        .classed('is-active', (d) => d.id === s || d.id === t)
        .classed('is-dim', (d) => d.id !== s && d.id !== t)
        .classed('is-selected', false);
      edges.forEach((e) => {
        const on = e.id === edge.id;
        e._active = on;
        edgeLineById.get(e.id).line.classed('is-active', on).classed('is-dim', !on).classed('is-selected', on && selKind === 'edge');
        labelPosById.get(e.id).classed('is-active', on).classed('is-dim', !on);
      });
    }
    layoutEdgeLabels();
  }

  /* ------------------------------------------------------------
     Hover card
     ------------------------------------------------------------ */
  function showHoverCard(node, event) {
    if (isMobile() || !event || state.selected) return;
    const f = FACTIONS[node.faction];
    const d = debutOf(node);
    hoverCard.innerHTML = `<div class="hc-top">${miniAvatar(node, 32)}<div><div class="hc-name">${esc(node.shortName)}</div><div class="hc-role">${esc(node.role)}</div></div></div><div class="hc-meta"><span class="hc-life is-${node.life}">${esc(lifeOf(node).name)}</span><span>初登场《${esc(d ? d.t : '')}》${d ? d.y : ''}</span></div><div class="hc-persona">${esc(node.persona)}</div><div class="hc-cta"><span>${esc(f.name)}</span><b>点击看档案 →</b></div>`;
    hoverCard.style.setProperty('--c', f.color);
    hoverCard.classList.add('is-visible');
    hoverCard.setAttribute('aria-hidden', 'false');
    moveHoverCard(event);
  }
  function moveHoverCard(event) {
    if (!event) return;
    const cw = hoverCard.offsetWidth || 252;
    const ch = hoverCard.offsetHeight || 140;
    let left = event.clientX + 20;
    let top = event.clientY + 20;
    if (left + cw > window.innerWidth - 10) left = event.clientX - cw - 18;
    if (top + ch > window.innerHeight - 10) top = event.clientY - ch - 18;
    left = clamp(left, 10, Math.max(10, window.innerWidth - cw - 10));
    top = clamp(top, 10, Math.max(10, window.innerHeight - ch - 10));
    hoverCard.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
  }
  function hideHoverCard() {
    hoverCard.classList.remove('is-visible');
    hoverCard.setAttribute('aria-hidden', 'true');
  }

  /* ------------------------------------------------------------
     Drawer: open / close / render
     ------------------------------------------------------------ */
  function setSheetExpanded(expanded, opts = {}) {
    if (!isMobile()) return;
    state.sheetExpanded = !!expanded;
    drawerEl.classList.toggle('is-expanded', state.sheetExpanded);
    if (drawerGrip) drawerGrip.setAttribute('aria-label', state.sheetExpanded ? '收起详情' : '展开详情');
    if (opts.repan !== false && state.selected && state.drawerOpen) {
      const sel = state.selected;
      window.setTimeout(() => {
        if (!state.selected || !state.drawerOpen || state.selected.id !== sel.id) return;
        if (sel.kind === 'node') panToNode(nodeById.get(sel.id), { duration: 320 });
        else panToEdge(edgeById.get(sel.id), { duration: 320 });
      }, 20);
    }
  }
  function openDrawer() {
    if (state.drawerOpen) return;
    state.drawerOpen = true;
    if (isMobile()) {
      state.sheetExpanded = false;
      drawerEl.classList.remove('is-expanded');
      if (drawerGrip) drawerGrip.setAttribute('aria-label', '展开详情');
    }
    document.body.classList.add('drawer-open');
    drawerEl.classList.add('is-open');
    drawerEl.setAttribute('aria-hidden', 'false');
    drawerEl.inert = false;
  }
  function closeDrawer(opts = {}) {
    if (!state.drawerOpen && !state.selected) return;
    const shouldRestore = opts.restoreFocus !== false;
    const target = state.returnFocus;
    state.selected = null;
    state.hover = null;
    state.drawerOpen = false;
    state.sheetExpanded = false;
    drawerEl.classList.remove('is-expanded');
    drawerEl.style.transform = '';
    drawerEl.style.opacity = '';
    if (drawerGrip) drawerGrip.setAttribute('aria-label', '展开详情');
    hideHoverCard();
    document.body.classList.remove('drawer-open');
    drawerEl.classList.remove('is-open');
    drawerEl.setAttribute('aria-hidden', 'true');
    drawerEl.inert = true;
    updateSpotlight();
    if (shouldRestore) {
      state.returnFocus = null;
      if (target && typeof target.focus === 'function' && target.isConnected) {
        try { target.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
        // Focusing the search box reopens its dropdown; that dropdown sits on top of the 筛选人物
        // button, so keep it closed until the user actually types or clicks the field again.
        if (target === searchInput) closeSearch();
      }
    } else {
      state.returnFocus = null;
    }
  }
  function focusDrawer() {
    try { drawerEl.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  function setDrawerAccent(color, alpha = 0.17) {
    drawerEl.style.setProperty('--accent', color);
    drawerEl.style.setProperty('--accent-soft', hexToRgba(color, alpha));
    drawerEl.style.setProperty('--accent-card', hexToRgba(color, 0.07));
  }
  function highlightText(text, query) {
    const q = query.trim();
    if (!q) return esc(text);
    const idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx < 0) return esc(text);
    return esc(text.slice(0, idx)) + '<mark>' + esc(text.slice(idx, idx + q.length)) + '</mark>' + esc(text.slice(idx + q.length));
  }

  function selectNode(id, opts = {}) {
    const n = nodeById.get(id);
    if (!n) return;
    if (!isNodeVisible(n)) {
      state.filters = createDefaultFilters();
      applyFilters({ fit: false });
    }
    if (state.filterOpen) closeFilterPanel({ refit: false });
    if (opts.trigger) {
      state.returnFocus = opts.trigger;
    } else if (document.activeElement === searchInput || searchWrap.contains(document.activeElement)) {
      state.returnFocus = searchInput;
    }
    dismissHint();
    state.selected = { kind: 'node', id };
    state.hover = null;
    hideHoverCard();
    closeSearch();
    track('node_view', { value: n.id, name: n.shortName });
    renderCharacter(n);
    const wasOpen = state.drawerOpen;
    openDrawer();
    drawerScroll.scrollTop = 0;
    updateSpotlight();
    panToNode(n, { duration: wasOpen ? 560 : 720 });
    focusDrawer();
  }
  function selectEdge(id) {
    const e = edgeById.get(id);
    if (!e) return;
    if (!isEdgeVisible(e)) return;
    if (state.filterOpen) closeFilterPanel({ refit: false });
    dismissHint();
    state.selected = { kind: 'edge', id };
    state.hover = null;
    hideHoverCard();
    closeSearch();
    track('edge_view', { value: e.id, name: e.label });
    renderEdge(e);
    const wasOpen = state.drawerOpen;
    openDrawer();
    drawerScroll.scrollTop = 0;
    updateSpotlight();
    panToEdge(e, { duration: wasOpen ? 620 : 720 });
    focusDrawer();
  }

  function relationRowHTML(center, e) {
    const rt = RELATION_TYPES[e.type] || RELATION_TYPES.ally;
    const otherId = endId(e.source) === center.id ? endId(e.target) : endId(e.source);
    const other = nodeById.get(otherId);
    if (!other) return '';
    return `<button type="button" class="rel-row" data-edge="${e.id}" aria-label="查看 ${esc(other.shortName)} 与 ${esc(center.shortName)} 的关系：${esc(e.label)}">
      ${miniAvatar(other, 32, 'rel-avatar')}
      <span class="rel-body">
        <span class="rel-top"><span class="rel-name">${esc(other.shortName)}</span><span class="rel-tag" style="--tc:${rt.color}"><i></i>${esc(e.label)}</span></span>
        <span class="rel-note">${esc(e.detail)}</span>
      </span>
      ${UI_ICONS.chevron}
    </button>`;
  }

  function renderCharacter(n) {
    const f = FACTIONS[n.faction];
    const rels = edges.filter((e) => endId(e.source) === n.id || endId(e.target) === n.id);
    const fileNo = String(NODES.findIndex((x) => x.id === n.id) + 1).padStart(2, '0');
    const src = avatarSrc(n);
    const life = lifeOf(n);
    const deb = debutOf(n);
    const era = DEBUT_ERAS.find((e) => e.id === n._era);
    const debutSub = n.debutNote || (era ? `${era.label} · ${era.name}` : '');
    const avatarInner = src
      ? `<img src="${src}" alt="" draggable="false">`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${ICONS[n.icon] || ''}</svg>`;
    setDrawerAccent(f.color, 0.17);
    drawerContent.innerHTML = `
      <div class="d-hero">
        <div class="d-avatar${src ? ' has-photo' : ''}" style="${nodeVars(n)}" aria-hidden="true">
          ${avatarInner}
        </div>
        <div class="d-head">
          <div class="d-kicker"><span class="eyebrow">CHARACTER FILE</span><span class="d-file-no">NO.${fileNo}</span></div>
          <h2 class="d-name">${esc(n.shortName)}</h2>
          <div class="d-alias">${esc(n.full)}</div>
        </div>
      </div>
      <div class="d-badges">
        <span class="pill pill-faction" style="--c:${f.color}"><i></i>${esc(f.name)}</span>
        <span class="pill is-life-${n.life}"><i></i>${esc(life.name)}</span>
        <span class="pill is-${esc(n.statusKind)}"><i></i>${esc(n.status)}</span>
      </div>
      <div class="d-facts">
        <div class="d-fact">
          <span class="df-k">初登场</span>
          <span class="df-v">${deb ? `《${esc(deb.t)}》<em>${esc(String(deb.y))}</em>` : '暂无'}</span>
          ${debutSub ? `<span class="df-s">${esc(debutSub)}</span>` : ''}
        </div>
        <div class="d-fact">
          <span class="df-k">生死</span>
          <span class="df-v is-${n.life}">${esc(life.name)}</span>
          <span class="df-s">${esc(n.lifeNote || life.desc)}</span>
        </div>
        <div class="d-fact">
          <span class="df-k">阵营</span>
          <span class="df-v" style="color:${f.color}">${esc(f.name)}</span>
          <span class="df-s">${esc(f.desc || '')}</span>
        </div>
      </div>
      <p class="d-actor">演员 · <b>${esc(n.actor)}</b></p>

      <section class="d-section">
        <div class="d-label"><span class="label-icon">${UI_ICONS.quote}</span>一句话认识 TA</div>
        <blockquote class="d-quote">${esc(n.persona)}</blockquote>
      </section>

      <section class="d-section">
        <div class="d-label"><span class="label-icon">${UI_ICONS.target}</span>《复联5》必看重点</div>
        <p class="d-card">${esc(n.doomsday)}</p>
      </section>

      <section class="d-section">
        <div class="d-label"><span class="label-icon">${UI_ICONS.link}</span>关键关系<span class="label-count">${rels.length}</span></div>
        <div class="d-rels">${rels.map((e) => relationRowHTML(n, e)).join('')}</div>
      </section>

      <section class="d-section">
        <div class="d-label"><span class="label-icon">${UI_ICONS.film}</span>关联影视剧</div>
        <div class="d-movies">${(n.movies || []).map(moviePillHTML).join('')}</div>
      </section>

      <div class="d-foot">点击上方任意关系可查看这段关系的来龙去脉；点击空白处、按 Esc 或点右上角收起。资料只整理到 2026.12.14 的公开信息，不含正片剧透。头像为公开宣传素材裁切，仅作影迷交流，版权归漫威及原作者所有。</div>
    `;
  }

  function edgePersonHTML(n) {
    const src = avatarSrc(n);
    const inner = src
      ? `<img src="${src}" alt="" draggable="false">`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICONS[n.icon] || ''}</svg>`;
    return `<button type="button" class="edge-person" data-goto="${n.id}" style="${nodeVars(n)}" aria-label="查看 ${esc(n.shortName)} 的人物档案">
      <span class="ep-avatar${src ? ' has-photo' : ''}" aria-hidden="true">${inner}</span>
      <span class="ep-name">${esc(n.shortName)}</span>
      <span class="ep-role">${esc(n.role)}</span>
    </button>`;
  }

  function renderEdge(e) {
    const s = nodeById.get(endId(e.source));
    const t = nodeById.get(endId(e.target));
    if (!s || !t) return;
    const rt = RELATION_TYPES[e.type] || RELATION_TYPES.ally;
    setDrawerAccent(rt.color, 0.16);
    drawerContent.innerHTML = `
      <div class="edge-hero">
        <div class="d-kicker"><span class="eyebrow">RELATIONSHIP FILE</span><span class="d-file-no">${esc(rt.name)}</span></div>
        <h2 class="edge-title">${esc(e.label)}</h2>
        <div class="edge-type-row">
          <span class="pill" style="--c:${rt.color}"><i></i>${esc(rt.name)}</span>
          <span class="pill">点击人物可跳转档案</span>
        </div>
      </div>
      <div class="edge-people">
        ${edgePersonHTML(s)}
        <div class="edge-link-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div>
        ${edgePersonHTML(t)}
      </div>
      <section class="d-section">
        <div class="d-label"><span class="label-icon">${UI_ICONS.chat}</span>大白话讲清这段关系</div>
        <p class="d-card edge-detail">${esc(e.detail)}</p>
      </section>
      <section class="d-section">
        <div class="d-label"><span class="label-icon">${UI_ICONS.film}</span>补课影视</div>
        <div class="d-movies">${(e.movies || []).map(moviePillHTML).join('')}</div>
      </section>
      <div class="d-foot">这段关系在《复联5》里会怎么发展，正片见分晓。本页只整理官方已公开的预告、访谈、彩蛋与已上映作品，不包含剧透。头像为公开宣传素材裁切，仅作影迷交流，版权归漫威及原作者所有。</div>
    `;
  }

  function initDrawer() {
    drawerClose.addEventListener('click', () => closeDrawer({ restoreFocus: !isTouchOnly() }));
    if (drawerGrip) {
      drawerGrip.addEventListener('click', () => {
        if (!isMobile()) return;
        if (performance.now() - state.lastSheetDragEnd < 280) return;
        setSheetExpanded(!state.sheetExpanded);
      });
      let gripDrag = null;
      drawerGrip.addEventListener('pointerdown', (ev) => {
        if (!isMobile() || (ev.pointerType === 'mouse' && ev.button !== 0)) return;
        gripDrag = { id: ev.pointerId, startY: ev.clientY, dy: 0, moved: false };
        state.sheetDragging = true;
        drawerEl.classList.add('is-sheet-dragging');
        try { drawerGrip.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
      });
      drawerGrip.addEventListener('pointermove', (ev) => {
        if (!gripDrag || ev.pointerId !== gripDrag.id) return;
        const dy = ev.clientY - gripDrag.startY;
        gripDrag.dy = dy;
        if (!gripDrag.moved && Math.abs(dy) > 6) gripDrag.moved = true;
        if (!gripDrag.moved) return;
        const offset = clamp(dy, -18, window.innerHeight * 0.62);
        drawerEl.style.transform = `translateY(${offset.toFixed(1)}px)`;
        if (dy > 0) drawerEl.style.opacity = String(Math.max(0.6, 1 - dy / (window.innerHeight * 0.5)));
      });
      const endGrip = (ev) => {
        if (!gripDrag || (ev.pointerId != null && ev.pointerId !== gripDrag.id)) return;
        const d = gripDrag;
        gripDrag = null;
        state.sheetDragging = false;
        drawerEl.classList.remove('is-sheet-dragging');
        drawerEl.style.transform = '';
        drawerEl.style.opacity = '';
        try { drawerGrip.releasePointerCapture(d.id); } catch (e) { /* ignore */ }
        if (!d.moved) return;
        state.lastSheetDragEnd = performance.now();
        if (d.dy > 84) { closeDrawer({ restoreFocus: false }); return; }
        if (d.dy < -36) { setSheetExpanded(true); return; }
        if (state.sheetExpanded && d.dy > 42) { setSheetExpanded(false); return; }
        const sel = state.selected;
        if (sel && state.drawerOpen) {
          window.setTimeout(() => {
            if (!state.selected || state.selected.id !== sel.id) return;
            if (sel.kind === 'node') panToNode(nodeById.get(sel.id), { duration: 280 });
            else panToEdge(edgeById.get(sel.id), { duration: 280 });
          }, 20);
        }
      };
      drawerGrip.addEventListener('pointerup', endGrip);
      drawerGrip.addEventListener('pointercancel', endGrip);
    }
    drawerContent.addEventListener('click', (ev) => {
      const goto = ev.target.closest('[data-goto]');
      if (goto) { selectNode(goto.getAttribute('data-goto')); return; }
      const edgeBtn = ev.target.closest('[data-edge]');
      if (edgeBtn) { selectEdge(edgeBtn.getAttribute('data-edge')); }
    });
  }

  /* ------------------------------------------------------------
     Filtering & stats
     ------------------------------------------------------------ */
  function updateStats() {
    const vNodes = NODES.filter(isNodeVisible).length;
    const vEdges = edges.filter(isEdgeVisible).length;
    const filtered = isFilteredState();
    statsText.textContent = filtered
      ? `${vNodes} / ${NODES.length} 人物 · ${vEdges} 条关系`
      : `${NODES.length} 人物 · ${edges.length} 条关系`;
    if (statsEl) statsEl.title = filtered ? '已筛选：点顶栏「清空」或右下角复位键恢复' : '当前可见的人物与关系数量';
  }

  function applyFilters(opts = {}) {
    if (state.selected) {
      const s = state.selected;
      const invalid = s.kind === 'node'
        ? !isNodeVisible(nodeById.get(s.id))
        : !isEdgeVisible(edgeById.get(s.id));
      if (invalid) closeDrawer({ restoreFocus: false });
    }
    if (state.hover) {
      const h = state.hover;
      const invalid = h.kind === 'node'
        ? !isNodeVisible(nodeById.get(h.id))
        : !isEdgeVisible(edgeById.get(h.id));
      if (invalid) { state.hover = null; hideHoverCard(); }
    }

    if (nodeSel) nodeSel.classed('is-filtered', (d) => !isNodeVisible(d));
    edges.forEach((e) => {
      const hidden = !isEdgeVisible(e);
      const rec = edgeLineById.get(e.id);
      if (rec) rec.line.classed('is-filtered', hidden);
      const lb = labelPosById.get(e.id);
      if (lb) lb.classed('is-filtered', hidden);
    });
    if (aurasLayer) {
      const lit = new Set(NODES.filter(isNodeVisible).map((n) => n.faction));
      aurasLayer.selectAll('.aura').classed('is-off', function () {
        return !lit.has(this.getAttribute('data-faction'));
      });
    }
    updateFilterRail();
    updateFilterPanel();
    updateStats();
    updateSpotlight();

    if (opts.fit !== false) {
      const ids = new Set(NODES.filter(isNodeVisible).map((n) => n.id));
      fitToVisible(ids, { duration: opts.duration ?? 650 });
    }
  }

  function resetLayout() {
    if (!simulation) return;
    simulation.alphaTarget(0).alpha(1);
    NODES.forEach((n) => {
      n.fx = null; n.fy = null;
      n.x = n.home.x; n.y = n.home.y;
      n.vx = 0; n.vy = 0;
    });
    for (let i = 0; i < 360; i++) simulation.tick();
    simulation.stop();
    renderTick();
  }

  function resetView() {
    dismissHint();
    closeSearch();
    if (searchInput) searchInput.value = '';
    if (searchClear) searchClear.hidden = true;
    closeDrawer({ restoreFocus: false });
    if (state.legendOpen) closeLegend();
    state.hover = null;
    hideHoverCard();
    state.filters = createDefaultFilters();
    applyFilters({ fit: false });
    resetLayout();
    fitToVisible(new Set(NODES.map((n) => n.id)), { duration: 760 });
  }

  /* ------------------------------------------------------------
     Search: live fuzzy search over names / aliases / actors / films
     ------------------------------------------------------------ */
  const searchIndex = NODES.map((n) => ({
    node: n,
    movieItems: (n.movies || []).map((k) => Object.assign({ key: k }, MOVIES[k]))
  }));
  const normalizeText = (s) => String(s == null ? '' : s).toLowerCase()
    .replace(/[\s　·•・\-_:：，,。.！!？?（）()\[\]「」『』《》“”"'’\/\\]/g, '');
  const isSubsequence = (needle, hay) => {
    let i = 0;
    for (let j = 0; j < hay.length && i < needle.length; j++) if (hay[j] === needle[i]) i++;
    return i === needle.length;
  };
  function scoreAgainst(nv, q, base) {
    if (!nv) return 0;
    if (nv === q) return base + 35;
    if (nv.startsWith(q)) return base + 15;
    if (nv.includes(q)) return base;
    if (q.length >= 2 && q.length <= nv.length && isSubsequence(q, nv)) return Math.max(1, base - 36);
    return 0;
  }

  function searchNodes(query) {
    const q = normalizeText(query);
    if (!q) return [];
    const results = [];
    searchIndex.forEach((it) => {
      const n = it.node;
      const f = FACTIONS[n.faction];
      let best = null;
      const consider = (cand) => { if (cand && cand.score > 0 && (!best || cand.score > best.score)) best = cand; };

      // name
      consider({ score: scoreAgainst(normalizeText(n.shortName), q, 106), kind: 'name', sub: `档案 · 初登场${debutText(n)} · ${lifeOf(n).name}` });
      // aliases / full / role
      [n.full, n.role].concat(n.aliases || []).forEach((val) => {
        const sc = scoreAgainst(normalizeText(val), q, 84);
        if (sc > 0) consider({ score: sc, kind: 'alias', sub: `别名 · ${val}` });
      });
      // actor
      const actorSc = scoreAgainst(normalizeText(n.actor), q, 58);
      if (actorSc > 0) consider({ score: actorSc, kind: 'actor', sub: `演员 · ${n.actor}` });
      // movies
      it.movieItems.forEach((m) => {
        const sc = Math.max(
          scoreAgainst(normalizeText(m.t), q, 74),
          scoreAgainst(normalizeText(m.en), q, 70),
          scoreAgainst(normalizeText(m.y), q, 50)
        );
        if (sc > 0 && String(m.y).length > 0) consider({ score: sc, kind: 'movie', sub: `影视 · 命中《${m.t}》（${m.y}）` });
      });
      // faction / team
      [f.name, f.filter].forEach((val) => {
        const sc = scoreAgainst(normalizeText(val), q, 54);
        if (sc > 0) consider({ score: sc, kind: 'faction', sub: `阵营 · ${f.name}` });
      });
      // life status / release status
      const life = lifeOf(n);
      const lifeTerms = n.life === 'dead' ? ['已牺牲', '牺牲', '死了'] : (n.life === 'variant' ? ['变体存活', '变体', '活着'] : ['存活', '活着']);
      lifeTerms.forEach((val) => {
        const sc = scoreAgainst(normalizeText(val), q, 58);
        if (sc > 0) consider({ score: sc, kind: 'life', sub: `生死 · ${life.name}（${life.desc}）` });
      });
      const relName = RELEASE_STATES[n._release] ? RELEASE_STATES[n._release].name : '';
      const relSc = scoreAgainst(normalizeText(relName), q, 50);
      if (relSc > 0) consider({ score: relSc, kind: 'release', sub: `《复联5》状态 · ${relName}` });
      if (best) {
        best.score += Math.min(6, (degreeById.get(n.id) || 0) * 0.35);
        results.push(Object.assign({ node: n }, best));
      }
    });
    results.sort((a, b) => b.score - a.score || (degreeById.get(b.node.id) - degreeById.get(a.node.id)) || a.node.shortName.localeCompare(b.node.shortName, 'zh-Hans-CN'));
    return results.slice(0, 9);
  }

  function renderSearch() {
    if (!state.searchOpen) return;
    const rawQ = searchInput.value.trim();
    searchClear.hidden = !rawQ;
    if (!rawQ) {
      state.searchMatches = [];
      state.searchIdx = -1;
      const chips = ['毁灭博士', '洛基', '钢铁侠', '初代复仇者', 'X战警', '已牺牲'];
      const note = isTouchOnly()
        ? '输入<b>人物、绰号、演员、电影名</b>，也能搜<b>「初代复仇者」「已牺牲」「2008」</b>，点结果直接飞过去。'
        : '输入<b>人物、绰号、演员、电影名</b>，也能搜<b>「初代复仇者」「已牺牲」「2008」</b>，按 <b>Enter</b> 直接飞过去。';
      searchResults.innerHTML = `<div class="search-note">${note}</div><div class="search-chips">${chips.map((c) => `<button type="button" class="search-chip" data-q="${esc(c)}">${esc(c)}</button>`).join('')}</div>`;
      searchInput.removeAttribute('aria-activedescendant');
      return;
    }
    const matches = searchNodes(rawQ);
    state.searchMatches = matches;
    state.searchIdx = matches.length ? 0 : -1;
    if (!matches.length) {
      searchResults.innerHTML = `<div class="search-empty">没找到“<b>${esc(rawQ)}</b>”。<br>试试人物名、外号、演员，或者电影名，比如“洛基”“钢铁侠”“X战警”。</div>`;
      searchInput.removeAttribute('aria-activedescendant');
      return;
    }
    searchResults.innerHTML = matches.map((m, i) => {
      const n = m.node, f = FACTIONS[n.faction];
      const on = i === state.searchIdx;
      return `<button type="button" class="search-item${on ? ' is-current' : ''}" role="option" id="search-opt-${i}" aria-selected="${on ? 'true' : 'false'}" data-id="${n.id}" data-idx="${i}">
        ${miniAvatar(n, 30)}
        <span class="search-item-main">
          <span class="search-item-top"><span class="search-item-name">${highlightText(n.shortName, rawQ)}</span><span class="search-item-role">${esc(n.role)}</span></span>
          <span class="search-item-sub">${esc(m.sub || n.full)}</span>
        </span>
        <span class="search-item-side"><span class="search-faction" style="--c:${f.color}">${esc(f.filter)}</span></span>
      </button>`;
    }).join('');
    const cur = matches[state.searchIdx];
    if (cur) searchInput.setAttribute('aria-activedescendant', `search-opt-${state.searchIdx}`);
  }

  function openSearch() {
    if (state.filterOpen) closeFilterPanel({ refit: false });
    state.searchOpen = true;
    searchResults.hidden = false;
    searchInput.setAttribute('aria-expanded', 'true');
    renderSearch();
  }
  function closeSearch() {
    state.searchOpen = false;
    state.searchIdx = -1;
    searchResults.hidden = true;
    searchInput.setAttribute('aria-expanded', 'false');
    searchInput.removeAttribute('aria-activedescendant');
  }
  function moveSearchSel(delta) {
    const n = state.searchMatches.length;
    if (!n) return;
    state.searchIdx = (state.searchIdx + delta + n) % n;
    $$('.search-item', searchResults).forEach((el, i) => {
      const on = i === state.searchIdx;
      el.classList.toggle('is-current', on);
      el.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    });
    searchInput.setAttribute('aria-activedescendant', `search-opt-${state.searchIdx}`);
  }
  function chooseSearchItem(idx) {
    const m = state.searchMatches[idx];
    if (!m) return;
    const n = m.node;
    const q = (searchInput.value || '').trim().slice(0, 40);
    if (q) track('search', { value: n.shortName, name: q });
    searchInput.value = n.shortName;
    searchClear.hidden = false;
    closeSearch();
    if (isMobile() || isTouchOnly()) searchInput.blur();
    selectNode(n.id, { trigger: searchInput });
  }

  function initSearch() {
    searchInput.addEventListener('focus', () => { if (!state.searchOpen) openSearch(); });
    searchInput.addEventListener('input', () => {
      if (!state.searchOpen) openSearch(); else renderSearch();
    });
    searchInput.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        if (!state.searchOpen) openSearch(); else moveSearchSel(1);
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        if (!state.searchOpen) openSearch(); else moveSearchSel(-1);
      } else if (ev.key === 'Enter') {
        ev.preventDefault();
        if (!state.searchOpen) openSearch();
        else if (state.searchMatches.length) chooseSearchItem(state.searchIdx >= 0 ? state.searchIdx : 0);
      } else if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopPropagation();
        if (state.searchOpen) closeSearch(); else searchInput.blur();
      }
    });
    searchResults.addEventListener('mousedown', (ev) => ev.preventDefault());
    searchResults.addEventListener('click', (ev) => {
      const chip = ev.target.closest('.search-chip');
      if (chip) {
        searchInput.value = chip.dataset.q || '';
        searchInput.focus();
        if (!state.searchOpen) openSearch(); else renderSearch();
        return;
      }
      const item = ev.target.closest('.search-item');
      if (item) chooseSearchItem(Number(item.dataset.idx));
    });
    searchClear.addEventListener('click', (ev) => {
      ev.stopPropagation();
      searchInput.value = '';
      searchClear.hidden = true;
      searchInput.focus();
      if (!state.searchOpen) openSearch(); else renderSearch();
    });
    searchPill.addEventListener('click', (ev) => {
      if (ev.target === searchClear || searchClear.contains(ev.target)) return;
      searchInput.focus();
      if (!state.searchOpen) openSearch();
    });
  }

  /* ------------------------------------------------------------
     Controls / legend / hints / global keyboard
     ------------------------------------------------------------ */
  function openLegend() {
    if (state.legendOpen) return;
    if (state.filterOpen) closeFilterPanel({ refit: false });
    if (state.searchOpen) closeSearch();
    state.legendOpen = true;
    track('legend_open');
    legendPanel.hidden = false;
    btnLegend.classList.add('is-active');
    btnLegend.setAttribute('aria-expanded', 'true');
  }
  function closeLegend() {
    if (!state.legendOpen) return;
    state.legendOpen = false;
    legendPanel.hidden = true;
    btnLegend.classList.remove('is-active');
    btnLegend.setAttribute('aria-expanded', 'false');
  }
  function toggleLegend() {
    if (state.legendOpen) closeLegend(); else openLegend();
  }

  let hintTimer = null;
  function dismissHint() {
    if (!hintEl) return;
    hintEl.classList.add('is-hidden');
    if (hintTimer) { clearTimeout(hintTimer); hintTimer = null; }
  }
  function startHintTimer() {
    if (!hintEl) return;
    if (hintTimer) clearTimeout(hintTimer);
    hintTimer = setTimeout(dismissHint, 3600);
  }

  function initControls() {
    btnZoomIn.addEventListener('click', () => zoomBy(1.3));
    btnZoomOut.addEventListener('click', () => zoomBy(1 / 1.3));
    btnReset.addEventListener('click', resetView);
    btnLegend.addEventListener('click', toggleLegend);
    legendClose.addEventListener('click', closeLegend);
    if (hintEl) hintEl.addEventListener('click', dismissHint);
    if (filterCloseBtn) filterCloseBtn.addEventListener('click', () => closeFilterPanel());
    if (filterDoneBtn) filterDoneBtn.addEventListener('click', () => closeFilterPanel());
    if (filterClearBtn) filterClearBtn.addEventListener('click', () => resetFilters());
    if (filterBackdrop) filterBackdrop.addEventListener('click', () => closeFilterPanel());
  }

  function initKeyboard() {
    window.addEventListener('keydown', (ev) => {
      const t = ev.target;
      const tag = t && t.tagName ? t.tagName.toLowerCase() : '';
      const typing = tag === 'input' || tag === 'textarea' || !!(t && t.isContentEditable);
      if (ev.key === 'Escape') {
        if (state.searchOpen) { closeSearch(); return; }
        if (state.filterOpen) { ev.preventDefault(); closeFilterPanel(); return; }
        if (state.drawerOpen || state.selected) { ev.preventDefault(); closeDrawer(); return; }
        if (state.legendOpen) { closeLegend(); return; }
        if (state.hover) { clearHover(); hideHoverCard(); return; }
        return;
      }
      if ((ev.metaKey || ev.ctrlKey) && !ev.altKey && ev.key.toLowerCase() === 'k') {
        ev.preventDefault();
        openSearch();
        searchInput.focus();
        searchInput.select();
        return;
      }
      if (typing || ev.metaKey || ev.ctrlKey || ev.altKey) return;
      if (ev.key === '/') {
        ev.preventDefault();
        openSearch();
        searchInput.focus();
        searchInput.select();
        return;
      }
      if (ev.key === 'f' || ev.key === 'F') { ev.preventDefault(); toggleFilterPanel(); return; }
      if (ev.key === 'l' || ev.key === 'L') { ev.preventDefault(); toggleLegend(); return; }
      if (ev.key === 'r' || ev.key === 'R') { ev.preventDefault(); resetView(); return; }
      if (ev.key === '+' || ev.key === '=') { ev.preventDefault(); zoomBy(1.3); return; }
      if (ev.key === '-' || ev.key === '_') { ev.preventDefault(); zoomBy(1 / 1.3); }
    });

    // Click / tap outside search, filter panel or legend closes the floating layers
    document.addEventListener('pointerdown', (ev) => {
      const target = ev.target;
      if (state.searchOpen && !searchWrap.contains(target)) closeSearch();
      if (state.legendOpen && !legendPanel.contains(target) && !btnLegend.contains(target)) closeLegend();
      if (state.filterOpen && !filterPanel.contains(target) && !(target.closest && target.closest('#filterRail'))) {
        // Let the backdrop close the panel on click, not on pointerdown: hiding it mid-tap would let
        // the synthetic click fall through to whatever chip or node sits underneath.
        if (filterBackdrop && (target === filterBackdrop || filterBackdrop.contains(target))) return;
        closeFilterPanel();
      }
    }, true);
  }

  function initPointerGuards() {
    svgEl.addEventListener('pointerdown', (ev) => {
      state.pointerDown = { x: ev.clientX, y: ev.clientY, type: ev.pointerType || 'mouse' };
      state.pointerMoved = false;
      dismissHint();
    });
    window.addEventListener('pointermove', (ev) => {
      if (!state.pointerDown || state.dragging) return;
      const slop = state.pointerDown.type === 'touch' ? 12 : 6;
      if (Math.hypot(ev.clientX - state.pointerDown.x, ev.clientY - state.pointerDown.y) > slop) state.pointerMoved = true;
    });
    const clearDown = () => { state.pointerDown = null; };
    window.addEventListener('pointerup', clearDown);
    window.addEventListener('pointercancel', clearDown);
  }

  function initResize() {
    let lastW = window.innerWidth, lastH = window.innerHeight;
    let t = null;
    window.addEventListener('resize', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const w = window.innerWidth, h = window.innerHeight;
        if (w === lastW && h === lastH) return;
        lastW = w; lastH = h;
        if (state.filterOpen) positionFilterPanel();
        if (state.searchOpen) return;
        const switched = relayoutForMode();
        if (state.selected) {
          if (state.selected.kind === 'node') panToNode(nodeById.get(state.selected.id), { duration: 420 });
          else panToEdge(edgeById.get(state.selected.id), { duration: 420 });
        } else {
          const ids = new Set(NODES.filter(isNodeVisible).map((n) => n.id));
          fitToVisible(ids, { duration: switched ? 0 : 420 });
        }
      }, 160);
    });
  }

  /* ------------------------------------------------------------
     Boot sequence
     ------------------------------------------------------------ */
  initStarfield();
  buildFilterRail();
  buildFilterPanel();
  buildLegend();
  initGraph();
  initSearch();
  initDrawer();
  initControls();
  initKeyboard();
  initPointerGuards();
  initResize();

  applyFilters({ fit: false });
  fitToVisible(new Set(NODES.map((n) => n.id)), { duration: 0 });
  simulation.alpha(0.1).restart();

  // Fade out loader after the first painted frame, then show the hint
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (loaderEl) {
        loaderEl.classList.add('is-done');
        window.setTimeout(() => { if (loaderEl && loaderEl.parentNode) loaderEl.parentNode.removeChild(loaderEl); }, 900);
      }
      startHintTimer();
    });
  });
}

/* ============================================================
   CDN loader with multi-source fallback (double-click friendly)
   ============================================================ */
(function loadD3AndBoot() {
  const CDNS = [
    'https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js',
    'https://unpkg.com/d3@7.9.0/dist/d3.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/d3/7.9.0/d3.min.js'
  ];
  let idx = 0, done = false;

  function showFatal(message) {
    if (done) return;
    done = true;
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('is-done');
    const fatal = document.getElementById('fatal');
    if (fatal) {
      fatal.hidden = false;
      const p = fatal.querySelector('p');
      if (p && message) p.textContent = message;
    }
  }
  function start() {
    if (done) return;
    try {
      boot();
      done = true;
    } catch (err) {
      console.error('[Doomsday graph] boot failed:', err);
      showFatal('图谱初始化时出了点问题。请刷新重试；如果仍然不行，换用最新版 Edge 或 Chrome 打开。');
    }
  }
  function next() {
    if (window.d3) { start(); return; }
    if (idx >= CDNS.length) { showFatal('D3 脚本没能从 CDN 加载成功。请检查网络后刷新重试。'); return; }
    const s = document.createElement('script');
    s.src = CDNS[idx++];
    s.async = true;
    s.onload = () => { if (window.d3) start(); else next(); };
    s.onerror = () => next();
    document.head.appendChild(s);
  }
  window.addEventListener('load', () => {
    window.setTimeout(() => {
      if (!done && !window.__DOOMSDAY_BOOTED__) showFatal('加载超时了。请检查网络后刷新重试。');
    }, 14000);
  });
  const retry = document.getElementById('fatalRetry');
  if (retry) retry.addEventListener('click', () => window.location.reload());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', next);
  else next();
})();
