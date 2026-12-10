# /// script
# requires-python = ">=3.11"
# dependencies = ["pillow>=11"]
# ///
"""
Turns what capture.ts wrote into the README's media: each still <name>.png into <name>.webp,
each clip (<name>/<n>.jpg with <name>.json, every frame's duration) into an animated <name>.webp
that loops, frames the same as the one before merged into it. Prints each file's size.

    uv run scripts/readme-media/encode.py <capture dir> <media dir>
"""

import json
import sys
from pathlib import Path

from PIL import Image, ImageChops

source, media = Path(sys.argv[1]), Path(sys.argv[2])
media.mkdir(parents=True, exist_ok=True)
STILL = 90  # lossy quality of a still
CLIP = 82  # and of a clip's frames

for still in sorted(source.glob("*.png")):
    target = media / f"{still.stem}.webp"
    Image.open(still).convert("RGB").save(target, quality=STILL, method=6)
    print(f"{target.name}: {target.stat().st_size / 1024:.0f} KB")

for timing in sorted(source.glob("*.json")):
    durations = json.loads(timing.read_text())["durations"]
    files = sorted((source / timing.stem).glob("*.jpg"))
    frames: list[Image.Image] = []
    kept: list[int] = []
    for file, duration in zip(files, durations, strict=True):
        frame = Image.open(file).convert("RGB")
        if frames and ImageChops.difference(frame, frames[-1]).getbbox() is None:
            kept[-1] += duration
            continue
        frames.append(frame)
        kept.append(duration)
    target = media / f"{timing.stem}.webp"
    frames[0].save(
        target,
        save_all=True,
        append_images=frames[1:],
        duration=kept,
        loop=0,
        quality=CLIP,
        method=6,
        minimize_size=True,
    )
    print(
        f"{target.name}: {target.stat().st_size / 1024:.0f} KB, {len(frames)} frames, "
        f"{sum(kept) / 1000:.1f} s, {frames[0].width}×{frames[0].height}"
    )
