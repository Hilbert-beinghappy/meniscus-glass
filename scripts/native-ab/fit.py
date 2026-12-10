# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy==2.3.5", "pillow==12.0.0", "scipy==1.16.3"]
# ///
"""
Fits a glass's tone and blur to the platform's own, read off a native A/B run (run.sh).

    uv run scripts/native-ab/fit.py <run dir> <layout.json> <slot> [<slot> …] [--theme light|dark]
        [--degree n] [--inset pt]

For each slot (one shape of one material, as `glass.regular.rect`), over every backdrop of its
scene at rest in that theme: the face is the native capture inside the shape, clear of its edge
by `--inset` pt (12 by default; where the lens bends, whose bent picture would read as blur:
clear glass bends 18.4pt in, measure.py `bend`, and off the README composite its 64pt circle
reads σ 1.75 12pt in, 1.25 19pt in) and of its label (pixels more than 40 levels off the face's
median). The backdrop behind it, blurred by σ, gives each pixel's Y (Rec. 709 on the encoded
levels) and colour C; the face is fitted, all three channels at once, as

    out = a + b·Y (+ c·Y² … to `--degree`, 1 by default) + g·(C − Y)

(a material's `tone`: curve [a, b, …], gain g), by least squares, at every σ from 0 to 8 pt by
0.25; the σ that fits best is the blur. Writes, per slot, the curve, g, σ, the fit's RMS (levels)
and what the curve gives over greys 0, 64, 128, 200 and 255, as JSON to stdout.
"""

import io
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageCms
from scipy import ndimage

SRGB = ImageCms.createProfile("sRGB")
WEIGHTS = np.array([0.2126, 0.7152, 0.0722])

arguments = sys.argv[1:]
options = {"--theme": "light", "--degree": "1", "--inset": "12"}
for option in options:
    if option in arguments:
        at = arguments.index(option)
        options[option] = arguments[at + 1]
        del arguments[at : at + 2]
theme, degree, inset_pt = options["--theme"], int(options["--degree"]), float(options["--inset"])
run, layout_path, *slot_ids = arguments
run = Path(run)
layout = json.loads(Path(layout_path).read_text())
manifests = [json.loads(p.read_text()) for p in sorted((run / "native").glob("manifest*.json"))]
shots = [shot for m in manifests for shot in m["shots"]]
scale = manifests[0]["scale"]


def load(path: Path) -> np.ndarray:
    """A capture as 8-bit sRGB (float), converted from the profile it is tagged with."""
    image = Image.open(path)
    profile = image.info.get("icc_profile")
    rgb = image.convert("RGBA").convert("RGB")
    if profile:
        rgb = ImageCms.profileToProfile(
            rgb, ImageCms.ImageCmsProfile(io.BytesIO(profile)), SRGB, renderingIntent=0
        )
    return np.asarray(rgb).astype(float)


def face_of(native: np.ndarray, backdrop: np.ndarray, slot: dict) -> np.ndarray:
    """The pixels of the shape's face: inside its box, clear of its edge and its label."""
    x, y, w, h = (int(round(slot[k] * scale)) for k in ("x", "y", "w", "h"))
    off = np.abs(native[y : y + h, x : x + w] - backdrop[y : y + h, x : x + w]).max(axis=2)
    # As far in from the shape's own outline (a circle's, a capsule's ends), not from its box.
    # The crop's own border counts as outside (a shape that fills it is still as far in), and a
    # pixel is as deep as its outer side: the first ring lies 0 in, not 1.
    shape = ndimage.binary_fill_holes(off > 5)
    depth = ndimage.distance_transform_edt(np.pad(shape, 1))[1:-1, 1:-1] - 0.5
    mask = np.zeros(native.shape[:2], bool)
    mask[y : y + h, x : x + w] = shape & (depth >= inset_pt * scale)
    if not mask.any():
        sys.exit(f"{slot['id']}: nothing lies {inset_pt:g}pt in from its edge")
    lum = native @ WEIGHTS
    mask &= np.abs(lum - np.median(lum[mask])) <= 40
    if not mask.any():
        sys.exit(f"{slot['id']}: no face is left clear of its label")
    return mask


results = {}
for slot_id in slot_ids:
    scene = next(s for s in layout["scenes"] if any(t["id"] == slot_id for t in s["slots"]))
    slot = next(t for t in scene["slots"] if t["id"] == slot_id)
    samples = []
    for shot in shots:
        if shot["scene"] != scene["id"] or shot["theme"] != theme or shot["state"] != "base":
            continue
        native = load(run / "native" / shot["file"])
        backdrop = load(run / "backdrops" / f"{shot['backdrop']}.png")
        samples.append((native, backdrop, face_of(native, backdrop, slot)))
    best = None
    for sigma in np.arange(0, 8.01, 0.25):
        design, target = [], []
        for native, backdrop, mask in samples:
            blurred = (
                np.stack(
                    [ndimage.gaussian_filter(backdrop[..., c], sigma * scale) for c in range(3)],
                    axis=2,
                )
                if sigma
                else backdrop
            )
            colour = blurred[mask]
            y = colour @ WEIGHTS
            for c in range(3):
                design.append(np.stack([y**k for k in range(degree + 1)] + [colour[:, c] - y], axis=1))
                target.append(native[mask][:, c])
        design, target = np.concatenate(design), np.concatenate(target)
        coefficients, *_ = np.linalg.lstsq(design, target, rcond=None)
        rms = float(np.sqrt(np.mean((design @ coefficients - target) ** 2)))
        if best is None or rms < best["rms"]:
            *curve, g = (float(v) for v in coefficients)
            best = {"curve": curve, "g": g, "sigma": float(sigma), "rms": rms}
    best["at"] = {
        grey: round(sum(c * grey**k for k, c in enumerate(best["curve"])), 1)
        for grey in (0, 64, 128, 200, 255)
    }
    best["pixels"] = int(sum(mask.sum() for *_, mask in samples))
    best["curve"] = [float(f"{c:.4g}") for c in best["curve"]]
    results[slot_id] = {k: round(v, 3) if isinstance(v, float) else v for k, v in best.items()}
print(json.dumps({"theme": theme, "scale": scale, "fits": results}, indent=1))
