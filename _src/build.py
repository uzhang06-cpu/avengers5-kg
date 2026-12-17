from pathlib import Path

src = Path(__file__).resolve().parent
out = src.parent / "index.html"

template = (src / "template.html").read_text(encoding="utf-8")
css = (src / "style.css").read_text(encoding="utf-8")
data = "\n\n".join(p.read_text(encoding="utf-8") for p in sorted(src.glob("data-*.js")))
app = (src / "app.js").read_text(encoding="utf-8")
track = (src / "analytics.js").read_text(encoding="utf-8")
d3 = (src / "vendor" / "d3.min.js").read_text(encoding="utf-8")

html = template.replace("/*__CSS__*/", css).replace("/*__D3__*/", d3).replace("/*__DATA__*/", data).replace("/*__APP__*/", app + "\n\n" + track)
out.write_text(html, encoding="utf-8", newline="\n")
print(f"built {out} ({len(html):,} chars, {html.count(chr(10)) + 1:,} lines)")
