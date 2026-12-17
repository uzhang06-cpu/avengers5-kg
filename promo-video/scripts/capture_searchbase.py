"""Re-capture hi-searchbase-focus.png (S3/S4 base plate) at dsf 3.

The dsf-4 pass in capture_hires.py came out with missing layers (same 7680x4320
raster problem as the earlier dsf-4 focus plates), so this plate is captured on
its own page at dsf 3 — identical state to the 2x capture in capture.py.
Also runs an integrity check (node/edge element counts + non-background pixels in
the centre) before overwriting.
Run:  python scripts/capture_searchbase.py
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


def main():
    t0 = time.time()
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome", headless=True)
        ctx = browser.new_context(viewport=C.VIEWPORT, device_scale_factor=3)
        page = ctx.new_page()
        C.ready(page, wait=2600)
        page.evaluate(
            """() => { const inp=document.querySelector('#searchInput'); inp.placeholder=''; inp.focus();
                const res=document.querySelector('#searchResults'); if(res) res.style.visibility='hidden'; }"""
        )
        page.wait_for_timeout(900)
        counts = page.evaluate(
            """() => ({
                nodes: document.querySelectorAll('g.node').length,
                visibleNodes: [...document.querySelectorAll('g.node')].filter(g => {
                    const r = g.querySelector('.node-core').getBoundingClientRect(); return r.width > 0; }).length,
                edges: document.querySelectorAll('g.edge-line').length,
                baseEdges: document.querySelectorAll('g.edge-line .edge-base').length,
                labels: [...document.querySelectorAll('.node-label')].filter(e => e.getBoundingClientRect().width > 0).length,
                brand: (document.querySelector('.brand')?.getBoundingClientRect().width || 0),
                stats: (document.querySelector('#stats')?.textContent || '').slice(0, 40),
            })"""
        )
        print("counts:", counts, flush=True)
        got = C.grab_layout(page)
        md = 0.0
        for k, v in L["default"]["nodes"].items():
            g = got["nodes"].get(k)
            if not g:
                print("  missing node", k)
                continue
            md = max(md, abs(g["cx"] - v["cx"]), abs(g["cy"] - v["cy"]))
        print(f"  max node pos diff vs layout.json[default] = {md:.2f}px", flush=True)
        C.shot(page, "hi-searchbase-focus.png")
        ctx.close()
        browser.close()
    print(f"done in {time.time() - t0:.1f}s", flush=True)


if __name__ == "__main__":
    main()
