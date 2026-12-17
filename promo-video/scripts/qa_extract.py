# Extract exact frames from a rendered mp4 for final QA: python scripts/qa_extract.py out/promo.mp4 out/qa/final 40,75,120,...
import subprocess, sys
from pathlib import Path

import imageio_ffmpeg

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
mp4 = Path(sys.argv[1]).resolve()
outdir = Path(sys.argv[2]).resolve()
outdir.mkdir(parents=True, exist_ok=True)
frames = [int(x) for x in sys.argv[3].split(',')]
for f in frames:
    dst = outdir / f'f{f:05d}.png'
    subprocess.run(
        [FFMPEG, '-v', 'error', '-y', '-i', str(mp4), '-vf', f"select='eq(n\\,{f})'", '-frames:v', '1', '-fps_mode', 'passthrough', str(dst)],
        check=True,
    )
    print(dst.name)
