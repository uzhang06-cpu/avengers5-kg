"""Re-capture the two focus-state pages (drawer hidden) at dsf=3.
The earlier dsf=4 full-page captures of animated states came out with missing layers."""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import capture as C
from playwright.sync_api import sync_playwright
from PIL import Image

L = json.loads((C.ROOT / "src" / "layout.json").read_text(encoding="utf-8"))

def check(tag, got, state):
    md = 0.0
    for k, v in L[state]["nodes"].items():
        if v["r"] <= 0: continue
        g = got["nodes"].get(k)
        if not g or (g["cx"] == 0 and g["cy"] == 0): continue
        md = max(md, abs(g["cx"] - v["cx"]), abs(g["cy"] - v["cy"]))
    print(f"  [{tag}] max node pos diff = {md:.2f}px", flush=True)

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)
    ctx = b.new_context(viewport=C.VIEWPORT, device_scale_factor=3)
    page = ctx.new_page()
    # --- tony ---
    C.ready(page)
    page.fill("#searchInput", "钢铁侠"); page.wait_for_timeout(600)
    page.evaluate("document.querySelector('#searchResults').style.visibility=''")
    page.wait_for_timeout(200)
    page.click('.search-item[data-id="tony"]')
    page.wait_for_timeout(2600)
    check("tony", C.grab_layout(page), "tony")
    page.evaluate("document.querySelector('#drawer').style.visibility='hidden'")
    page.wait_for_timeout(500)
    C.shot(page, "hi-tony-focus-bg.png")
    # --- edge ---
    C.ready(page)
    page.evaluate("""() => { const hit=document.querySelector('g.edge-line[data-edge="e10"] .edge-hit');
        hit.dispatchEvent(new MouseEvent('click',{bubbles:true, clientX:708, clientY:247})); }""")
    page.wait_for_timeout(2600)
    check("edge", C.grab_layout(page), "edge")
    page.evaluate("document.querySelector('#drawer').style.visibility='hidden'")
    page.wait_for_timeout(500)
    C.shot(page, "hi-edge-focus-bg.png")
    ctx.close(); b.close()

T = C.OUT
# re-crop derived textures at dsf 3
im = Image.open(T / "hi-edge-focus-bg.png").convert("RGBA")
s = 3
x, y, w, h = 841.42, 552.93, 90.72, 25.92
c = im.crop((round(x*s), round(y*s), round((x+w)*s), round((y+h)*s))); c.save(T / "cut-edge-label.png"); print("cut-edge-label", c.size)
c = im.crop((700*s, 500*s, 1090*s, 670*s)); c.save(T / "crop-edge-snapshot.png"); print("crop-edge-snapshot", c.size)
# previews
for n in ("hi-tony-focus-bg", "hi-edge-focus-bg"):
    Image.open(T / f"{n}.png").convert("RGB").resize((960, 540), Image.LANCZOS).save(C.ROOT / "analysis" / "thumbs" / f"{n}.jpg", quality=85)
    print(n, Image.open(T / f"{n}.png").size)
