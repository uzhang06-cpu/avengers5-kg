"""Hi-res re-capture of the textures that are magnified in the promo.

Uses the exact same real-page states as scripts/capture.py, only at a higher
deviceScaleFactor so that zoomed camera moves (1.4x-2.6x) downsample instead of
upsample: dsf 4 for the search / tony / edge states, dsf 3 for the overview /
filter states. Node positions are checked against layout.json.
Run:  python scripts/capture_hires.py
"""
from __future__ import annotations

import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import capture as C  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

L = json.loads((C.ROOT / "src" / "layout.json").read_text(encoding="utf-8"))


def exp_nodes(state):
    return {k: (v["cx"], v["cy"]) for k, v in L[state]["nodes"].items() if v["r"] > 0}


def check(tag, got, state):
    md = 0.0
    for k, (x, y) in exp_nodes(state).items():
        g = got["nodes"].get(k)
        if not g or (g["cx"] == 0 and g["cy"] == 0):
            continue
        md = max(md, abs(g["cx"] - x), abs(g["cy"] - y))
    print(f"  [{tag}] max node pos diff vs layout.json[{state}] = {md:.2f}px", flush=True)


def main():
    t0 = time.time()
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome", headless=True)
        for dsf, jobs in ((4, ["search", "edge"]), (3, ["default", "filter"])):
            ctx = browser.new_context(viewport=C.VIEWPORT, device_scale_factor=dsf)
            page = ctx.new_page()
            if "search" in jobs:
                print("== dsf4 search", flush=True)
                C.ready(page)
                page.evaluate(
                    """() => { const inp=document.querySelector('#searchInput'); inp.placeholder=''; inp.focus();
                        const res=document.querySelector('#searchResults'); if(res) res.style.visibility='hidden'; }"""
                )
                page.wait_for_timeout(320)
                C.shot(page, "hi-searchbase-focus.png")
                page.fill("#searchInput", "钢铁侠")
                page.wait_for_timeout(480)
                page.evaluate("document.querySelector('#searchResults').style.visibility=''")
                page.wait_for_timeout(120)
                C.shot(page, "hi-search-results-tony.png", selector="#searchResults")
                page.click('.search-item[data-id="tony"]')
                page.wait_for_timeout(1350)
                check("tony", C.grab_layout(page), "tony")
                C.shot(page, "hi-drawer-tony.png", selector="#drawer")
                page.evaluate("document.querySelector('#drawer').style.visibility='hidden'")
                page.wait_for_timeout(160)
                C.shot(page, "hi-tony-focus-bg.png")
                page.evaluate("document.querySelector('#drawer').style.visibility=''")
            if "edge" in jobs:
                print("== dsf4 edge", flush=True)
                C.ready(page)
                page.evaluate(
                    """() => { const hit=document.querySelector('g.edge-line[data-edge="e10"] .edge-hit');
                        hit.dispatchEvent(new MouseEvent('click',{bubbles:true, clientX:708, clientY:247})); }"""
                )
                page.wait_for_timeout(1400)
                check("edge", C.grab_layout(page), "edge")
                C.shot(page, "hi-drawer-edge.png", selector="#drawer")
                page.evaluate("document.querySelector('#drawer').style.visibility='hidden'")
                page.wait_for_timeout(160)
                C.shot(page, "hi-edge-focus-bg.png")
            if "default" in jobs:
                print("== dsf3 default", flush=True)
                C.ready(page)
                C.shot(page, "hi-graph-default.png")
                check("default", C.grab_layout(page), "default")
            if "filter" in jobs:
                print("== dsf3 filter", flush=True)
                page.click("#filterMore")
                page.wait_for_timeout(780)
                C.shot(page, "hi-filter-panel-open.png", selector="#filterPanel")
                page.click('.fp-chip[data-facet="factions"][data-value="xmen"]')
                page.wait_for_timeout(520)
                C.shot(page, "hi-filter-panel-xmen.png", selector="#filterPanel")
                page.click("#filterDone")
                page.wait_for_timeout(1100)
                check("filtered", C.grab_layout(page), "filteredXmen")
                C.shot(page, "hi-filtered-xmen.png")
            ctx.close()
        browser.close()
    print(f"done in {time.time()-t0:.1f}s", flush=True)


if __name__ == "__main__":
    main()
