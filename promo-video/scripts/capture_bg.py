"""Re-capture the pure background plate (only the product's .bg layer visible)."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import capture as C
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", headless=True)
    ctx = b.new_context(viewport=C.VIEWPORT, device_scale_factor=2)
    page = ctx.new_page()
    C.ready(page)
    C.freeze_raf(page)
    n = page.evaluate("""() => {
      let hidden = 0;
      document.querySelectorAll('body > *').forEach(e => {
        if (!e.classList.contains('bg')) { e.style.display = 'none'; hidden++; }
      });
      return hidden;
    }""")
    page.wait_for_timeout(200)
    print('hidden body children:', n, flush=True)
    C.shot(page, 'bg-empty.png')
    ctx.close(); b.close()
