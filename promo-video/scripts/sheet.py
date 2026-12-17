import sys
from PIL import Image
out = sys.argv[1]; frames = sys.argv[2].split(',')
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 2
w, h = (960, 540) if cols == 2 else (640, 360)
rows = (len(frames) + cols - 1) // cols
sheet = Image.new('RGB', (w * cols, h * rows), (0, 0, 0))
for i, f in enumerate(frames):
    im = Image.open(f'out/qa/f{int(f):05d}.png').convert('RGB').resize((w, h), Image.LANCZOS)
    sheet.paste(im, ((i % cols) * w, (i // cols) * h))
sheet.save(out, quality=88)
print('saved', out, sheet.size)
