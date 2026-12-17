"""Capture the real Avengers 5 knowledge graph page into promo textures + layout.json.

Every page-state texture comes from the real index.html (opened with system Chrome
through Playwright), at 1920x1080 @2x. Element cutouts are real screenshots too.
Run:  python scripts/capture.py
"""
from __future__ import annotations

import json
import re
import sys
import time
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PROJECT = ROOT.parent
URL = (PROJECT / "index.html").resolve().as_uri()
OUT = ROOT / "public" / "textures"
LAYOUT = ROOT / "src" / "layout.json"
OUT.mkdir(parents=True, exist_ok=True)
(ROOT / "src").mkdir(parents=True, exist_ok=True)

VIEWPORT = {"width": 1920, "height": 1080}
DSF = 2
SETTLE = 520


def log(*a):
    print(*a, flush=True)


def ready(page, wait=2000):
    page.goto(URL, wait_until="load")
    page.wait_for_function("document.querySelectorAll('g.node').length === 35", timeout=15000)
    page.wait_for_timeout(wait)
    # freeze the rAF starfield & CSS glow drift once the page has settled
    page.evaluate(
        """() => {
          document.querySelector('#hint')?.classList.add('is-hidden');
          const st = document.createElement('style');
          st.textContent = '.bg-glow{animation:none !important}';
          document.head.appendChild(st);
        }"""
    )
    page.wait_for_timeout(420)
    page.evaluate("window.requestAnimationFrame = () => 0")
    page.wait_for_timeout(90)


def freeze_raf(page):
    page.evaluate("window.requestAnimationFrame = () => 0")
    page.wait_for_timeout(80)


def bbox(page, sel):
    return page.evaluate(
        """(sel) => { const e=document.querySelector(sel); if(!e) return null;
            const r=e.getBoundingClientRect(); return {x:+r.x.toFixed(2),y:+r.y.toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2)}; }""",
        sel,
    )


def shot(page, name, full=False, selector=None, timeout=20000):
    path = OUT / name
    if selector:
        # clip-based capture: exact rendered pixels of the element rect (avoids
        # locator.screenshot's scroll-into-view failures on fixed/SVG elements)
        r = page.evaluate(
            """(sel) => { const e=document.querySelector(sel); if(!e) return null;
                const r=e.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height}; }""",
            selector,
        )
        if not r or r["width"] <= 0 or r["height"] <= 0:
            raise RuntimeError(f"bad clip for {selector}: {r}")
        x = max(0, r["x"]); y = max(0, r["y"])
        w = min(VIEWPORT["width"] - x, r["width"] + (r["x"] - x))
        h = min(VIEWPORT["height"] - y, r["height"] + (r["y"] - y))
        page.screenshot(path=str(path), clip={"x": x, "y": y, "width": w, "height": h}, timeout=timeout)
    else:
        page.screenshot(path=str(path), full_page=full, timeout=timeout)
    log("  saved", name)


def grab_layout(page):
    return page.evaluate(
        """() => {
        const b = (sel) => { const e=document.querySelector(sel); if(!e) return null; const r=e.getBoundingClientRect(); return {x:+r.x.toFixed(2),y:+r.y.toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2)}; };
        const round = (v) => Math.round(v*10)/10;
        const nodes = {};
        document.querySelectorAll('g.node').forEach(g => {
          const id = g.dataset.id;
          const core = g.querySelector('.node-core').getBoundingClientRect();
          const halo = g.querySelector('.node-halo').getBoundingClientRect();
          const label = g.querySelector('.node-label');
          const lb = label ? label.getBoundingClientRect() : null;
          nodes[id] = {
            shortName: label ? label.textContent : id,
            cx: round(core.x + core.width/2), cy: round(core.y + core.height/2),
            r: round(core.width/2), haloR: round(halo.width/2),
            labelBox: lb ? {x:round(lb.x),y:round(lb.y),w:round(lb.width),h:round(lb.height)} : null,
            faction: g.getAttribute('style') ? '' : '',
          };
        });
        const edgePts = (id) => {
          const p = document.querySelector(`g.edge-line[data-edge="${id}"] .edge-base`);
          if (!p) return null;
          const L = p.getTotalLength(); const m = p.getScreenCTM(); const out = [];
          for (let i=0;i<=60;i++){ const pt=p.getPointAtLength(L*i/60); const sp=new DOMPoint(pt.x,pt.y).matrixTransform(m); out.push([round(sp.x), round(sp.y)]); }
          return out;
        };
        return {
          boxes: {
            brand: b('.brand'), searchPill: b('.search-pill'), searchInput: b('#searchInput'), searchClear: b('#searchClear'),
            searchKbd: b('.search-kbd'), stats: b('#stats'), filterRail: b('#filterRail'), filterMore: b('#filterMore'),
            controls: b('#controls'), hint: b('#hint'), dataNote: b('.data-note'), drawer: b('#drawer'),
            filterPanel: b('#filterPanel'), filterDone: b('#filterDone'), filterClear: b('#filterClear'), filterResult: b('#filterResult'),
            searchResults: b('#searchResults'), searchItem0: b('.search-item'), drawerScroll: b('#drawerScroll'),
            dHero: b('.d-hero'), dBadges: b('.d-badges'), dFacts: b('.d-facts'), dActor: b('.d-actor'), dQuote: b('.d-quote'), dCard: b('.d-card'),
            edgeTitle: b('.edge-title'), edgePeople: b('.edge-people'), edgeDetail: b('.edge-detail'),
          },
          nodes,
          edge10: { pts: edgePts('e10'), label: b('g.edge-label[data-edge="e10"]') },
          statsText: document.querySelector('#statsText')?.textContent,
          searchValue: document.querySelector('#searchInput')?.value,
          searchMatches: [...document.querySelectorAll('.search-item')].map(e=>({id:e.dataset.id, text:e.innerText.replace(/\\n+/g,' | '), box:(()=>{const r=e.getBoundingClientRect();return {x:+r.x.toFixed(2),y:+r.y.toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2)}})()})),
          filterResult: document.querySelector('#filterResult')?.textContent,
          chips: [...document.querySelectorAll('.fp-chip')].map(c=>({facet:c.dataset.facet, value:c.dataset.value, label:c.textContent.trim(), on:c.classList.contains('is-on'), box:(()=>{const r=c.getBoundingClientRect();return {x:+r.x.toFixed(2),y:+r.y.toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2)}})()})),
          visibleNodes: [...document.querySelectorAll('g.node')].filter(g=>getComputedStyle(g).display!=='none' && Number(getComputedStyle(g).opacity)>0.5).map(g=>g.dataset.id),
          drawerText: document.querySelector('#drawerContent')?.innerText?.slice(0, 900),
          drawerOpen: document.body.classList.contains('drawer-open'),
          filterRailChips: [...document.querySelectorAll('.fa-chip')].map(c=>c.innerText.replace(/\\n+/g,' ')),
          bodyClasses: document.body.className,
        };
      }"""
    )


def main():
    layout = {"viewport": VIEWPORT, "pageH": 1080, "dsf": DSF, "url": "file://..."}

    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome", headless=True)
        ctx = browser.new_context(viewport=VIEWPORT, device_scale_factor=DSF)
        page = ctx.new_page()

        # ------------------------------------------------------------------
        # 0. Background plate (only .bg visible)
        # ------------------------------------------------------------------
        log("== bg-empty")
        ready(page)
        freeze_raf(page)
        page.evaluate(
            """() => {
              for (const sel of ['.topbar', '#graph', '#hint', '.data-note', '#controls', '#legendPanel', '#filterPanel', '#filterBackdrop', '#hoverCard', '#drawer', '#loader', '#fatal']) {
                document.querySelectorAll(sel).forEach(e => e.style.visibility = 'hidden');
              }
            }"""
        )
        page.wait_for_timeout(160)
        shot(page, "bg-empty.png")
        page.evaluate(
            """() => {
              for (const sel of ['.topbar', '#graph', '#hint', '.data-note', '#controls', '#legendPanel', '#filterPanel', '#filterBackdrop', '#hoverCard', '#drawer', '#loader', '#fatal']) {
                document.querySelectorAll(sel).forEach(e => e.style.visibility = '');
              }
            }"""
        )

        # ------------------------------------------------------------------
        # 1. Default graph (hint dismissed)
        # ------------------------------------------------------------------
        log("== graph-default")
        # starfield frozen; page has settled to home positions; hint hidden
        page.wait_for_timeout(300)
        shot(page, "graph-default.png")
        base = grab_layout(page)
        layout["default"] = base
        log("  stats:", base["statsText"], "doom:", base["nodes"]["doom"])

        # cutouts from the clean default state
        shot(page, "cut-brand.png", selector=".brand")
        shot(page, "cut-search-pill.png", selector=".search-pill")
        shot(page, "cut-stats.png", selector="#stats")
        shot(page, "cut-filter-rail.png", selector="#filterRail")
        shot(page, "cut-filter-trigger.png", selector="#filterMore")
        shot(page, "cut-controls.png", selector="#controls")

        # ------------------------------------------------------------------
        # 2. Search: focus state with placeholder cleared (typing base)
        # ------------------------------------------------------------------
        log("== search")
        page.evaluate(
            """() => {
              const inp = document.querySelector('#searchInput');
              inp.placeholder = '';
              inp.focus();
              const res = document.querySelector('#searchResults');
              if (res) res.style.visibility = 'hidden';
            }"""
        )
        page.wait_for_timeout(320)
        shot(page, "searchbase-focus.png")
        layout["searchbase"] = {
            "boxes": {k: v for k, v in grab_layout(page)["boxes"].items() if k in ("searchPill", "searchInput", "searchKbd", "searchClear")}
        }

        # type 钢铁侠 for real
        page.fill("#searchInput", "钢铁侠")
        page.wait_for_timeout(480)
        page.evaluate("document.querySelector('#searchResults').style.visibility = ''")
        page.wait_for_timeout(120)
        shot(page, "search-results-tony.png", selector="#searchResults")
        full_search = grab_layout(page)
        layout["search"] = full_search
        log("  results:", [(m["id"], m["text"][:30]) for m in full_search["searchMatches"]], "box:", full_search["boxes"]["searchResults"])

        # click the single result -> profile
        page.click('.search-item[data-id="tony"]')
        page.wait_for_timeout(1350)
        shot(page, "tony-selected.png")
        drawer_box = bbox(page, "#drawer")
        shot(page, "drawer-tony.png", selector="#drawer")
        tonylayout = grab_layout(page)
        layout["tony"] = tonylayout
        log("  tony selected drawer:", drawer_box, "active node:", {k: v for k, v in tonylayout["nodes"].items() if k == "tony"})
        # focus background: same real state, drawer hidden (for sliding the real drawer cutout in)
        page.evaluate("document.querySelector('#drawer').style.visibility = 'hidden'")
        page.wait_for_timeout(160)
        shot(page, "tony-focus-bg.png")
        page.evaluate("document.querySelector('#drawer').style.visibility = ''")

        # ------------------------------------------------------------------
        # 3. Filter: open panel -> select X战警 -> done
        # ------------------------------------------------------------------
        log("== filter")
        ready(page)
        page.click("#filterMore")
        page.wait_for_timeout(780)
        shot(page, "filter-panel-open.png", selector="#filterPanel")
        f_open = grab_layout(page)
        layout["filterOpen"] = f_open
        log("  panel:", f_open["boxes"]["filterPanel"], "result:", f_open["filterResult"])
        # panel state after selecting X战警 (chip on)
        page.click('.fp-chip[data-facet="factions"][data-value="xmen"]')
        page.wait_for_timeout(520)
        shot(page, "filter-panel-xmen.png", selector="#filterPanel")
        f_x = grab_layout(page)
        layout["filterXmenPanel"] = f_x
        log("  after chip:", f_x["filterResult"], "chips on:", [(c["facet"], c["value"], c["label"]) for c in f_x["chips"] if c["on"]])
        page.click("#filterDone")
        page.wait_for_timeout(1100)
        shot(page, "filtered-xmen.png")
        f_done = grab_layout(page)
        layout["filteredXmen"] = f_done
        log("  filtered stats:", f_done["statsText"], "visible:", f_done["visibleNodes"])

        # ------------------------------------------------------------------
        # 4. Edge: click 雷神—洛基 (e10 冤种兄弟)
        # ------------------------------------------------------------------
        log("== edge")
        ready(page)
        pre = grab_layout(page)
        layout["default"]["edge10"]["pts"] = pre["edge10"]["pts"]
        page.evaluate(
            """() => {
              const hit = document.querySelector('g.edge-line[data-edge="e10"] .edge-hit');
              hit.dispatchEvent(new MouseEvent('click', {bubbles: true, clientX: 708, clientY: 247}));
            }"""
        )
        page.wait_for_timeout(1400)
        shot(page, "edge-selected.png")
        e_sel = grab_layout(page)
        layout["edge"] = e_sel
        shot(page, "drawer-edge.png", selector="#drawer")
        log("  edge drawer:", e_sel["drawerOpen"], "title:", e_sel["boxes"]["edgeTitle"])
        page.evaluate("document.querySelector('#drawer').style.visibility = 'hidden'")
        page.wait_for_timeout(160)
        shot(page, "edge-focus-bg.png")
        page.evaluate("document.querySelector('#drawer').style.visibility = ''")

        # ------------------------------------------------------------------
        # 5. Filtered state: also capture a focus background without panel (already filtered-xmen.png)
        # ------------------------------------------------------------------
        # ------------------------------------------------------------------
        # 6. Mobile 390x844 @3x
        # ------------------------------------------------------------------
        log("== mobile")
        mctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=3, is_mobile=True, has_touch=True)
        mp = mctx.new_page()
        mp.goto(URL, wait_until="load")
        mp.wait_for_function("document.querySelectorAll('g.node').length === 35", timeout=15000)
        mp.wait_for_timeout(2600)
        mp.screenshot(path=str(OUT / "mobile.png"))
        log("  saved mobile.png")
        layout["mobile"] = {"w": 390, "h": 844, "dsf": 3}
        mctx.close()

        browser.close()

    # ------------------------------------------------------------------
    # 7. Copy in-app data-derived metadata (factions, key stats) into layout
    # ------------------------------------------------------------------
    src_core = (PROJECT / "_src" / "data-00-core.js").read_text(encoding="utf-8")
    factions = {}
    for m in re.finditer(
        r"(\w+):\s*\{\s*name:\s*'([^']+)',\s*filter:\s*'([^']+)',\s*desc:\s*'([^']*)',\s*color:\s*'([^']+)'", src_core
    ):
        fid, name, flt, desc, color = m.groups()
        factions[fid] = {"name": name, "filter": flt, "desc": desc, "color": color}
    layout["factions"] = factions
    layout["counts"] = {"nodes": 35, "edges": 86, "factions": 11, "confirmed": 26, "teased": 4, "unannounced": 5}

    # node -> faction & names from data files
    data_all = "\n".join(
        (PROJECT / "_src" / p).read_text(encoding="utf-8")
        for p in sorted((PROJECT / "_src").glob("data-0[1-3]-nodes.js"))
    )
    for m in re.finditer(r"id:\s*'(\w+)'[^}]*?shortName:\s*'([^']+)'[^}]*?faction:\s*'(\w+)'", data_all, re.S):
        nid, short, fac = m.groups()
        if nid in layout["default"]["nodes"]:
            layout["default"]["nodes"][nid]["shortName"] = short
            layout["default"]["nodes"][nid]["faction"] = fac
            layout["default"]["nodes"][nid]["color"] = factions.get(fac, {}).get("color", "#94A3B8")

    LAYOUT.write_text(json.dumps(layout, ensure_ascii=False, indent=1), encoding="utf-8")
    log("wrote", LAYOUT)

    # sanity: report sizes / alpha
    for p in sorted(OUT.glob("*.png")):
        if p.name.startswith("probe-"):
            continue
        im = Image.open(p)
        log(f"  {p.name}: {im.size} mode={im.mode}")


if __name__ == "__main__":
    main()
