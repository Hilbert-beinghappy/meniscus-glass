# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy==2.3.5", "pillow==12.0.0", "scipy==1.16.3"]
# ///
"""
Measures each slot of native/<platform>/layout.json in the platform's capture and in the web's,
both over the same backdrop, and writes what differs (native − web), most severe first.

    uv run scripts/native-ab/measure.py <run dir> <layout.json> <crops dir> <results stem>

<run dir> holds backdrops/, native/ (manifest*.json, one per run of the native side, and its PNGs,
tagged with the display's profile and converted here to sRGB) and web/ (sRGB). Writes
<results stem>.json and .md, and a left/right crop per slot (left native, right web) into
<crops dir>. Lengths are in pixels of the captures; their tolerances are a point's worth.

What is measured, per slot, theme and backdrop, on each side alone:
  box       the control: pixels more than 5 levels off the backdrop (for a sheet, an alert or a
            menu, more than 12 off that side's own capture without it), joined, their bounding box;
  radius    each corner's radius from the area the shape leaves out of its box (r²(1 − π/4)),
            averaged over the four;
  ink       the label: pixels more than 40 levels off the body's median, its box (height is the
            cap height for "Button"), its baseline from the box's centre, its padding, its colour
            and its stroke (2 · area / perimeter of the half-coverage outline);
  body      the mean colour of the control less its edge and its ink, on the pixels both sides
            share, as sRGB and CIELAB, and ΔE2000 between them;
  edge      the mean luminance of each of the first four rows inside the top and the bottom edge,
            less the body's (a rim light is positive, a stroke negative): the outermost row
            (`outline`, half covered, so it also carries the antialiasing) and the strongest of
            the three inside it (`rim`);
  shadow    the mean luminance off the reference in the twelve rows under the box: its deepest
            level and how far it reaches (the last row below −1 level);
  opacity   for a disabled slot, its strength (the mean distance from the reference over its box)
            over that of its enabled twin;
  scrim     under a sheet, an alert or a menu, the mean change of the page around it;
  thumb     a slider's thumb, a held control's lens: its height and its width 0.78 of the way
            down (clear of the track), found apart from the track (thumb_of);
  track     a slider's track far from its thumb (0.85 of the way along): how tall it stands and
            its colour down its middle;
  sides     each side's profile along its normal, per channel, from 12pt outside to 12pt inside
            (of the thumb, where there is one): its highlight, its dark line, which way and how far
            its colours part, the shadow outside it and how its face stands 8 to 12pt in (a
            held lens's shadow on its own face) (sides()); the raw profiles are written to
            <crops dir>/profiles.json;
  sharp     clear glass over the picture: its face's detail over the backdrop's (lensing());
  bend      and down its straight top and bottom, which row of the backdrop each of its rows
            shows: how far 4pt in it reaches further in (`pull`, pt) and how far in the bend
            reaches (`reach`, pt); the rows' whole paths go to profiles.json too.
Only the measures that mean something for a slot are ranked (APPLIES); check.py holds the sides.
"""

import io
import json
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageCms
from scipy import ndimage

run, layout_path, crops, stem = (Path(arg) for arg in sys.argv[1:5])
layout = json.loads(layout_path.read_text())
manifests = [json.loads(p.read_text()) for p in sorted((run / "native").glob("manifest*.json"))]
manifest = {**manifests[0], "shots": [shot for m in manifests for shot in m["shots"]]}
# The system accent each run drew in: the Mac's one run, or iOS's per appearance.
ACCENTS = {
    "/".join(sorted({shot["theme"] for shot in m["shots"]})): m["accent"] for m in manifests
}
crops.mkdir(parents=True, exist_ok=True)
SRGB = ImageCms.createProfile("sRGB")


def load(path: Path) -> np.ndarray:
    """A capture as 8-bit sRGB (float), converted from the profile it is tagged with."""
    image = Image.open(path)
    profile = image.info.get("icc_profile")
    rgba = image.convert("RGBA")
    rgb = rgba.convert("RGB")
    if profile:
        rgb = ImageCms.profileToProfile(
            rgb, ImageCms.ImageCmsProfile(io.BytesIO(profile)), SRGB, renderingIntent=0
        )
    return np.asarray(rgb).astype(float)


def luminance(rgb: np.ndarray) -> np.ndarray:
    return rgb @ np.array([0.2126, 0.7152, 0.0722])


def lab(rgb: np.ndarray) -> np.ndarray:
    c = rgb / 255
    linear = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    xyz = linear @ np.array(
        [[0.4124, 0.2126, 0.0193], [0.3576, 0.7152, 0.1192], [0.1805, 0.0722, 0.9505]]
    )
    xyz = xyz / np.array([0.95047, 1.0, 1.08883])
    f = np.where(xyz > 216 / 24389, np.cbrt(xyz), (24389 / 27 * xyz + 16) / 116)
    return np.array([116 * f[1] - 16, 500 * (f[0] - f[1]), 200 * (f[1] - f[2])])


def delta_e2000(a: np.ndarray, b: np.ndarray) -> float:
    (l1, a1, b1), (l2, a2, b2) = a, b
    c1, c2 = math.hypot(a1, b1), math.hypot(a2, b2)
    cm = (c1 + c2) / 2
    g = 0.5 * (1 - math.sqrt(cm**7 / (cm**7 + 25**7)))
    a1p, a2p = a1 * (1 + g), a2 * (1 + g)
    c1p, c2p = math.hypot(a1p, b1), math.hypot(a2p, b2)
    h1p = math.degrees(math.atan2(b1, a1p)) % 360
    h2p = math.degrees(math.atan2(b2, a2p)) % 360
    dl, dc = l2 - l1, c2p - c1p
    dh = 0.0 if c1p * c2p == 0 else (h2p - h1p + 180) % 360 - 180
    dH = 2 * math.sqrt(c1p * c2p) * math.sin(math.radians(dh / 2))
    lm, cmp_ = (l1 + l2) / 2, (c1p + c2p) / 2
    hm = h1p + h2p if c1p * c2p == 0 else (
        (h1p + h2p) / 2 if abs(h1p - h2p) <= 180 else (h1p + h2p + 360) / 2
    )
    t = (
        1
        - 0.17 * math.cos(math.radians(hm - 30))
        + 0.24 * math.cos(math.radians(2 * hm))
        + 0.32 * math.cos(math.radians(3 * hm + 6))
        - 0.20 * math.cos(math.radians(4 * hm - 63))
    )
    sl = 1 + 0.015 * (lm - 50) ** 2 / math.sqrt(20 + (lm - 50) ** 2)
    sc, sh = 1 + 0.045 * cmp_, 1 + 0.015 * cmp_ * t
    rt = (
        -2
        * math.sqrt(cmp_**7 / (cmp_**7 + 25**7))
        * math.sin(math.radians(60 * math.exp(-(((hm - 275) / 25) ** 2))))
    )
    return math.sqrt(
        (dl / sl) ** 2 + (dc / sc) ** 2 + (dH / sh) ** 2 + rt * (dc / sc) * (dH / sh)
    )


def box_of(mask: np.ndarray):
    ys, xs = np.nonzero(mask)
    if len(xs) == 0:
        return None
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1


THUMBED = ("slider", "press.slider", "press.toggle", "press.segmented")


def step_in(off: np.ndarray) -> int | None:
    """Where a line run from outside a shape inward first meets its edge: the first step of 10 levels
    or more in any channel (`off`, the line less the backdrop, n × 3), past any soft shadow on the
    way in (whose steps are smaller)."""
    steps = np.abs(np.diff(off, axis=0)).max(axis=1)
    found = np.nonzero(steps >= 10)[0]
    return int(found[0]) + 1 if len(found) else None


def thumb_of(crop: np.ndarray, ref: np.ndarray, keep: np.ndarray, box):
    """A slider's thumb (or a held control's lens): the columns where the control stands tallest,
    its top and bottom where a line down their middle meets its edge, its sides where a line across
    its lower part (clear of the track) does."""
    bx0, by0, bx1, by1 = box
    tall = keep[by0:by1, bx0:bx1].sum(axis=0)
    columns = np.nonzero(tall >= 0.9 * tall.max())[0]
    centre = bx0 + int(round((columns[0] + columns[-1]) / 2))
    off = crop[:, centre] - ref[:, centre]
    middle = (by0 + by1) // 2
    top = step_in(off[:middle])
    bottom = step_in(off[middle:][::-1])
    if top is None or bottom is None:
        return None
    bottom = crop.shape[0] - 1 - bottom
    row = top + int(round(0.78 * (bottom - top)))
    off = crop[row] - ref[row]
    left = step_in(off[:centre])
    right = step_in(off[centre:][::-1])
    if left is None or right is None:
        return None
    return left, top, crop.shape[1] - right, bottom + 1


def sides(crop: np.ndarray, ref: np.ndarray, box, row: int | None = None) -> dict:
    """Each side's profile along its normal through its middle, per channel: a line (averaged over
    the straight part of the side, at least its middle) run from 12pt outside to 12pt inside,
    placed where it first meets the edge (step_in), offset 0 the outermost pixel of the shape.
    From it: `hi`, the brightest lift of the outer 2pt over the face 3–5pt in (a rim's highlight);
    `line`, the darkest of the outermost point against what lies just outside (a dark line); `tint`,
    blue less red over the outer 2pt, less the face's (which way the colours part); `chroma`, the
    largest |blue − red| there, less the face's (how far); `shift`, where red's lift over the outer
    2pt is centred less where blue's is (pt; positive, blue lies further out); and the shadow
    outside, luminance against the backdrop from 1 to 12pt out: its deepest level, how far out that
    is and how far it reaches (pt, the last below −1), and its sum (levels·pt); and `face`, the
    shape 8 to 12pt in against the backdrop under it (a held lens's shadow on its own face: toward
    its top as toward its bottom)."""
    bx0, by0, bx1, by1 = box
    w, h = bx1 - bx0, by1 - by0
    outside, inside = int(round(12 * SCALE)), int(round(12 * SCALE))
    point = max(1, int(round(SCALE)))
    out = {}
    for name in ("top", "bottom", "left", "right"):
        along, across = (w, h) if name in ("top", "bottom") else (h, w)
        half = max(0, min(along // 6, (along - across) // 2 - point))
        start = (bx0 if name in ("top", "bottom") else by0) + along // 2 - half
        lanes = range(start, start + 2 * half + 1)
        if row is not None and name in ("left", "right"):
            lanes = range(row, row + 1)
        # Each lane from far outside in to the middle of the shape.
        middle_row, middle_column = by0 + h // 2, bx0 + w // 2
        if name == "top":
            lines = [(crop[:middle_row, c], ref[:middle_row, c]) for c in lanes]
        elif name == "bottom":
            lines = [(crop[middle_row:, c][::-1], ref[middle_row:, c][::-1]) for c in lanes]
        elif name == "left":
            lines = [(crop[r, :middle_column], ref[r, :middle_column]) for r in lanes]
        else:
            lines = [(crop[r, middle_column:][::-1], ref[r, middle_column:][::-1]) for r in lanes]
        length = min(len(line) for line, _ in lines)
        line = np.mean([line[len(line) - length:] for line, _ in lines], axis=0)
        back = np.mean([back[len(back) - length:] for _, back in lines], axis=0)
        edge = step_in(line - back)
        if edge is None or edge < point:
            continue
        lo, hi_ = max(0, edge - outside), min(length, edge + inside)
        rgb, base = line[lo:hi_], back[lo:hi_]
        offsets = np.arange(lo, hi_) - edge
        lum = luminance(rgb)
        band = (offsets >= 0) & (offsets < 2 * point)
        face = (offsets >= 3 * point) & (offsets < 5 * point)
        if not band.any() or not face.any():
            continue
        face_rgb = rgb[face].mean(axis=0)
        tint = rgb[:, 2] - rgb[:, 0]
        face_tint = float(face_rgb[2] - face_rgb[0])
        lifts = {}
        for k, channel in ((0, "red"), (2, "blue")):
            lift = np.clip(rgb[band, k] - face_rgb[k], 0, None)
            lifts[channel] = float((offsets[band] * lift).sum() / lift.sum()) if lift.sum() > 3 else None
        outer = (offsets >= 0) & (offsets < point)
        shade = lum - luminance(base)
        away = (offsets < -point + 1) & (offsets >= -outside)
        record = {
            "hi": round(float((lum[band] - luminance(face_rgb)).max()), 1),
            "line": round(float((lum[outer] - luminance(base[outer])).min()), 1),
            "tint": round(float(tint[band].mean() - face_tint), 1),
            "chroma": round(float(np.abs(tint[band] - face_tint).max()), 1),
            "shift": (round((lifts["red"] - lifts["blue"]) / SCALE, 2)
                      if lifts["red"] is not None and lifts["blue"] is not None else None),
        }
        deep = (offsets >= 8 * point) & (offsets < 12 * point)
        # All four points of it, or a shape too shallow to hold them is read at another depth.
        if deep.sum() == 4 * point:
            record["face"] = round(float(shade[deep].mean()), 1)
        if away.any():
            dark = shade[away]
            at = offsets[away]
            record["shadow"] = {
                "depth": round(float(dark.min()), 1),
                "at": round(float(-at[int(np.argmin(dark))]) / SCALE, 2),
                "reach": round(float(max([-o for o, v in zip(at, dark) if v < -1], default=0))
                               / SCALE, 2),
                "sum": round(float(np.clip(dark, None, 0).sum()) / SCALE, 1),
            }
        record["_profile"] = {"offsets": offsets.tolist(), "rgb": np.round(rgb, 1).tolist(),
                              "under": np.round(base, 1).tolist()}
        out[name] = record
    return out


def lensing(lum: np.ndarray, back: np.ndarray, shape: np.ndarray, box, radius, ink) -> dict:
    """How sharp a glass's face is and how its edge bends what lies behind it, read against the
    backdrop (`back`, luminance; only where it has detail to read: the picture). `sharp`: the
    face's detail (its luminance less its own 3pt mean, over the shape at least 2pt in and away
    from the label) over the backdrop's on the same pixels: 1 shows every line, a blur less. `bend`:
    along the straight part of the top and the bottom edge, row by row from the middle out, which
    row of the backdrop the face shows there (each row's run across, against the backdrop's rows
    1pt blurred, the best correlated within 4pt of where the rows before it lead): its depth less
    the row's own is the bend D(d), read from three quarters of the way to the middle (clear of a
    capsule's label) or 40pt in. Of it, `pull` is D 4pt in (pt: clear of the rim, whose rows are lit
    past reading) and `reach` how far in from the edge D stays 2pt or more (pt: its tail, under a
    point or two, wavers by a few points on a 1x capture)."""
    bx0, by0, bx1, by1 = box
    inside = np.zeros(lum.shape, bool)
    inside[by0:by1, bx0:bx1] = shape
    depth = ndimage.distance_transform_edt(inside) / SCALE
    label = np.zeros(lum.shape, bool)
    label[by0:by1, bx0:bx1] = ink
    label = ndimage.binary_dilation(label, iterations=max(1, int(2 * SCALE)))
    # The local mean leaves the label out too: its ink is no detail of the backdrop's.
    plain = inside & ~label
    weight = ndimage.gaussian_filter(plain.astype(float), 3 * SCALE)

    def detail(image):
        mean = ndimage.gaussian_filter(np.where(plain, image, 0), 3 * SCALE)
        return image - mean / np.maximum(weight, 1e-6)

    face = (depth >= 2) & plain
    texture = float(detail(back)[face].std()) if face.sum() > 20 else 0.0
    if texture < 2:
        return {}
    out: dict = {"sharp": round(float(detail(lum)[face].std()) / texture, 3)}
    half_w, half_h = (bx1 - bx0) / 2, (by1 - by0) / 2
    straight = half_w - min(1.4 * (radius if radius is not None else half_h), half_w, half_h)
    if straight < 8 * SCALE:
        return out
    centre = (bx0 + bx1) / 2
    columns = np.arange(int(np.ceil(centre - straight)), int(centre + straight))
    blurred = ndimage.gaussian_filter(back, SCALE)
    # Each edge where the straight part first stands 8 levels off the backdrop (the box takes in
    # any pixel 5 off, a corner's or a stray one), as the pixel boundary it lies on.
    off = np.abs(lum - back)[:, columns].mean(axis=1)
    standing = np.nonzero(off >= 8)[0]
    # Each in its own half of the box: an edge that does not stand out is not read off the other.
    middle = (by0 + by1) / 2
    upper, lower = standing[standing < middle], standing[standing >= middle]
    edges = {}
    if len(upper):
        edges["top"] = int(upper[0])
    if len(lower):
        edges["bottom"] = int(lower[-1]) + 1
    if not edges:
        return out
    step = 0.05
    out["bend"] = {}
    for name, edge in edges.items():
        inward = 1 if name == "top" else -1
        path: list[tuple[float, float]] = []
        for k in reversed(range(int(min(40, 0.75 * half_h / SCALE) * SCALE))):
            j = edge + k if name == "top" else edge - 1 - k
            if not 0 <= j < lum.shape[0]:
                continue
            d = (k + 0.5) / SCALE
            keep = columns[~label[j, columns]]
            if len(keep) < 8 * SCALE:
                continue
            row = lum[j, keep] - lum[j, keep].mean()
            # A row with nothing to tell rows apart by (a flat one) is not placed.
            if row.std() < 1:
                continue
            if not path:
                guess = d
            elif len(path) == 1:
                guess = path[-1][1]
            else:
                guess = path[-1][1] + (path[-1][1] - path[-2][1]) * (d - path[-1][0]) / (
                    path[-1][0] - path[-2][0])
            candidates = np.arange(guess - 4, guess + 4 + step / 2, step)
            # The backdrop's row `candidates` pt in from the edge, as a pixel coordinate.
            ys = np.repeat((edge + inward * candidates * SCALE - 0.5 * inward
                            - (0 if name == "top" else 1))[:, None], len(keep), axis=1)
            xs = np.repeat(keep[None, :].astype(float), len(candidates), axis=0)
            seen = ndimage.map_coordinates(blurred, [ys, xs], order=1, mode="nearest")
            seen -= seen.mean(axis=1, keepdims=True)
            score = (seen @ row) / (np.linalg.norm(seen, axis=1) * np.linalg.norm(row) + 1e-9)
            # Only rows the capture holds, and only a row it resembles.
            score[(ys[:, 0] < 0) | (ys[:, 0] > back.shape[0] - 1)] = -1
            best = int(np.argmax(score))
            if score[best] < 0.5:
                continue
            path.append((d, float(candidates[best])))
        if len(path) < 3:
            continue
        shown = np.array([d for d, _ in path])[::-1]
        pull = np.array([s - d for d, s in path])[::-1]
        read = {"_path": [[round(d, 2), round(p, 2)] for d, p in zip(shown, pull)]}
        # Only from rows that were placed: `pull` between two within 1.5pt of 4pt, one each side;
        # `reach` where the rows start by 4pt in (0 where none of them is bent 2pt). Else unread.
        near = shown[np.abs(shown - 4) <= 1.5]
        if len(near) and near.min() <= 4 <= near.max():
            read["pull"] = round(float(np.interp(4, shown, pull)), 2)
        if shown.min() <= 4:
            bent = [(d, p) for d, p in zip(shown, pull) if d >= 2]
            under = next((i for i, (_, p) in enumerate(bent) if p < 2), None)
            if not any(p >= 2 for _, p in bent):
                read["reach"] = 0.0
            elif under is None:
                read["reach"] = round(float(shown.max()), 2)
            # The row where it falls under 2pt, only next to the row before it.
            elif under == 0 or bent[under][0] - bent[under - 1][0] <= 1.5:
                read["reach"] = round(float(bent[under][0]), 2)
        out["bend"][name] = read
    return out


def measure(image, reference, slot: dict, threshold: float, frame=None):
    """One side's slot; `frame` (x, y, width, height in pixels), where a window's is known."""
    x0, y0 = max(slot["x"], 0), max(slot["y"], 0)
    x1, y1 = min(slot["x"] + slot["w"], image.shape[1]), min(slot["y"] + slot["h"], image.shape[0])
    crop, ref = image[y0:y1, x0:x1], reference[y0:y1, x0:x1]
    off = np.abs(crop - ref).max(axis=2)
    labels, count = ndimage.label(off > threshold)
    sizes = ndimage.sum(np.ones_like(off), labels, range(1, count + 1))
    keep = np.isin(labels, [i + 1 for i, size in enumerate(sizes) if size >= 6])
    if frame is not None:
        fx, fy, fw, fh = (int(round(v)) for v in frame)
        inside = np.zeros_like(keep)
        inside[max(fy - y0, 0) : fy - y0 + fh, max(fx - x0, 0) : fx - x0 + fw] = True
        keep &= inside
        box = (max(fx - x0, 0), max(fy - y0, 0), min(fx - x0 + fw, x1 - x0), min(fy - y0 + fh, y1 - y0))
    else:
        box = box_of(keep)
    if box is None:
        return None
    bx0, by0, bx1, by1 = box
    w, h = bx1 - bx0, by1 - by0
    shape = ndimage.binary_fill_holes(keep)[by0:by1, bx0:bx1]
    fill = float(shape.mean())
    result: dict = {
        "x": bx0 + x0 - slot["x"],
        "y": by0 + y0 - slot["y"],
        "width": w,
        "height": h,
        "fill": round(fill, 3),
        "strength": round(float(off[by0:by1, bx0:bx1].mean()), 2),
    }
    if fill > 0.75 and min(w, h) >= 8:
        reach = min(w, h) // 2
        radii = []
        for cy, cx in ((0, 0), (0, w - reach), (h - reach, 0), (h - reach, w - reach)):
            missing = float((~shape[cy : cy + reach, cx : cx + reach]).sum())
            radii.append(math.sqrt(missing / (1 - math.pi / 4)))
        result["radius"] = round(float(np.mean(radii)), 2)
    inner = crop[by0:by1, bx0:bx1]
    inset = max(2, min(w, h) // 6) if fill > 0.75 else 0
    body_region = np.zeros((h, w), bool)
    body_region[inset : h - inset, inset : w - inset] = True
    body_region &= shape
    if body_region.sum() < 10:
        body_region = shape
    median = np.median(inner[body_region], axis=0)
    distance = np.abs(inner - median).max(axis=2)
    ink = (distance > 40) & body_region if fill > 0.75 else (off[by0:by1, bx0:bx1] > 40)
    labels, count = ndimage.label(ink)
    if count:
        sizes = ndimage.sum(np.ones_like(distance), labels, range(1, count + 1))
        ink = np.isin(labels, [i + 1 for i, size in enumerate(sizes) if size >= 3])
    ink_box = box_of(ink)
    if ink_box is not None:
        ix0, iy0, ix1, iy1 = ink_box
        strong = distance[ink]
        coverage = np.clip(distance / max(np.percentile(strong, 90), 1), 0, 1)
        coverage[~ndimage.binary_dilation(ink, iterations=1)] = 0
        half = coverage >= 0.5
        perimeter = (
            np.abs(np.diff(half.astype(int), axis=0)).sum()
            + np.abs(np.diff(half.astype(int), axis=1)).sum()
        )
        result["ink"] = {
            "width": ix1 - ix0,
            "height": iy1 - iy0,
            "left": ix0,
            "right": w - ix1,
            "top": iy0,
            "baseline": round(iy1 - h / 2, 1),
            "stroke": round(2 * float(coverage.sum()) / max(int(perimeter), 1), 3),
            "colour": [round(v, 1) for v in inner[ink & (distance >= np.percentile(strong, 70))]
                       .mean(axis=0).tolist()],
        }
    near_ink = ndimage.binary_dilation(ink, iterations=2)
    body = body_region & ~near_ink
    result["_body"] = (body, (bx0 + x0, by0 + y0))
    body_lum = float(luminance(inner[body]).mean()) if body.any() else float("nan")
    middle = slice(w // 4, max(w - w // 4, w // 4 + 1))
    edge = {}
    for name, rows in (("top", range(0, 4)), ("bottom", range(h - 1, h - 5, -1))):
        profile = []
        for row in rows:
            line = shape[row, middle]
            values = luminance(inner[row, middle][line]) if line.any() else np.array([body_lum])
            profile.append(round(float(values.mean()) - body_lum, 1))
        edge[name] = profile
    result["edge"] = edge
    # Clear glass's face against the backdrop: how sharp, and how its edge bends it.
    if slot["id"].startswith("glass.clear"):
        result.update(lensing(luminance(crop), luminance(ref), shape, (bx0, by0, bx1, by1),
                              result.get("radius"), ink))
    # A slider's thumb and a held control's lens are read on their own (thumb_of): the sides of
    # the box are its track's.
    outline, lane = (bx0, by0, bx1, by1), None
    if slot["id"].startswith(THUMBED):
        found = thumb_of(crop, ref, keep, outline)
        if found:
            tx0, ty0, tx1, ty1 = found
            result["thumb"] = {"x": tx0 + x0 - slot["x"], "y": ty0 + y0 - slot["y"],
                               "width": tx1 - tx0, "height": ty1 - ty0}
            outline = found
            if slot["id"].startswith(("slider", "press.slider")):
                # The track far from the thumb (0.85 of the way along): how tall it stands and its
                # colour down its middle point, which holding the thumb does not change.
                column = bx0 + int(0.85 * w)
                standing = np.nonzero(keep[:, column])[0]
                middle = (by0 + by1) // 2
                band = crop[middle - max(1, int(SCALE)) : middle + max(1, int(SCALE)), column]
                result["track"] = {
                    "height": int(standing[-1] - standing[0] + 1) if len(standing) else 0,
                    "colour": [round(v, 1) for v in band.mean(axis=0).tolist()],
                }
            lane = ty0 + int(round(0.78 * (ty1 - 1 - ty0)))
    result["sides"] = sides(crop, ref, outline, lane)
    below = []
    for d in range(1, 13):
        row = by1 + d - 1
        if row >= crop.shape[0]:
            break
        columns = slice(bx0 + w // 4, max(bx1 - w // 4, bx0 + w // 4 + 1))
        below.append(float((luminance(crop[row, columns]) - luminance(ref[row, columns])).mean()))
    if below:
        deepest = min(below)
        reach = max([d + 1 for d, v in enumerate(below) if v < -1], default=0)
        result["shadow"] = {"depth": round(deepest, 1), "reach": reach}
    return result


# A disabled slot's enabled twins, the first that exists: the same slot without `.disabled`, or
# its `.on` (a switch, a checkbox).
def twins(slot_id: str) -> list[str]:
    if ".disabled" not in slot_id:
        return []
    return [slot_id.replace(".disabled", "", 1), slot_id.replace(".disabled", ".on", 1)]


def side_by_side(a: np.ndarray, b: np.ndarray, path: Path):
    gap = 6
    out = np.full((a.shape[0], a.shape[1] * 2 + gap, 3), 255.0)
    out[:, : a.shape[1]] = a
    out[:, a.shape[1] + gap :] = b
    image = Image.fromarray(out.clip(0, 255).astype(np.uint8))
    image.resize((image.width * 2, image.height * 2), Image.NEAREST).save(path)


backdrops = {p.stem: load(p) for p in (run / "backdrops").glob("*.png")}
# Slots are laid out in points; the captures are at the display's scale. Lengths below are pixels.
SCALE = manifest["scale"]


def scaled(slot: dict) -> dict:
    return {**slot, **{k: int(round(slot[k] * SCALE)) for k in ("x", "y", "w", "h")}}


scenes = {scene["id"]: scene for scene in layout["scenes"]}
web_frames = json.loads((run / "web" / "frames.json").read_text())
rows = []
fidelity = []
# Each side's raw profile (sides()), for plots and crops: written beside the crops, not the results.
profiles: list = []
for shot in manifest["shots"]:
    scene = scenes[shot["scene"]]
    state = shot["state"]
    native = load(run / "native" / shot["file"])
    for extra in shot["windows"][1:]:
        piece = load(run / "native" / extra["file"])
        x, y = int(round(extra["x"] * SCALE)), int(round(extra["y"] * SCALE))
        native[y : y + piece.shape[0], x : x + piece.shape[1]] = piece
    suffix = "" if state == "base" else f"-{state}"
    name = f"{shot['scene']}-{shot['theme']}-{shot['backdrop']}"
    web = load(run / "web" / f"{name}{suffix}.png")
    backdrop = backdrops[shot["backdrop"]]
    if state == "base":
        slots = [scaled(slot) for slot in scene["slots"]]
        native_ref = web_ref = backdrop
        if scene["window"] == "plain":
            # How far the native capture is from the backdrop where no slot lies, below the band
            # the system draws over (iOS's status bar): the noise floor.
            free = np.ones(backdrop.shape[:2], bool)
            free[: int(layout["statusBar"] * SCALE)] = False
            for slot in slots:
                free[slot["y"] : slot["y"] + slot["h"], slot["x"] : slot["x"] + slot["w"]] = False
            fidelity.append(
                {
                    "capture": name,
                    "native_max": float(np.abs(native - backdrop)[free].max()),
                    "native_p99": float(np.percentile(np.abs(native - backdrop)[free], 99)),
                    "web_max": float(np.abs(web - backdrop)[free].max()),
                }
            )
    elif any(s["state"] == state and "press" in s for s in scene["states"]):
        # A control held down: measured against the backdrop, as at rest.
        slots = [scaled(s["slot"]) for s in scene["states"] if s["state"] == state]
        native_ref = web_ref = backdrop
    else:
        slots = [scaled(s["slot"]) for s in scene["states"] if s["state"] == state]
        base = next(
            s for s in manifest["shots"]
            if s["scene"] == shot["scene"] and s["theme"] == shot["theme"]
            and s["backdrop"] == shot["backdrop"] and s["state"] == "base"
        )
        native_ref = load(run / "native" / base["file"])
        web_ref = load(run / "web" / f"{name}.png")
    frames = {"native": None, "web": None}
    if shot.get("frame"):
        frames["native"] = [v * SCALE for v in shot["frame"]]
        frames["web"] = [v * SCALE for v in web_frames.get(f"{name}{suffix}", [])] or None
    for slot in slots:
        has_web = slot.get("web", True) is not None
        # A faint fill (a bordered button's) is 6 levels off the backdrop; a sheet's or a menu's
        # shadow reaches further than that, so over a capture without it the bar is higher.
        threshold = 5 if native_ref is backdrop else 12
        scrims = {}
        if frames["native"] and frames["web"]:
            # What the page under the sheet or menu turned into: its mean change in the slot
            # away from the window (and its shadow); the window's shape is read against it.
            refs = {}
            for side, image, ref in (("native", native, native_ref), ("web", web, web_ref)):
                fx, fy, fw, fh = (int(round(v)) for v in frames[side])
                ring = np.zeros(backdrop.shape[:2], bool)
                ring[slot["y"] : slot["y"] + slot["h"], slot["x"] : slot["x"] + slot["w"]] = True
                ring[max(fy - 24, 0) : fy + fh + 24, max(fx - 24, 0) : fx + fw + 24] = False
                shift = (image - ref)[ring].mean(axis=0) if ring.any() else np.zeros(3)
                scrims[side] = [round(v, 1) for v in shift.tolist()]
                refs[side] = ref + shift
            native_ref, web_ref = refs["native"], refs["web"]
        n = measure(native, native_ref, slot, threshold, frames["native"])
        wm = measure(web, web_ref, slot, threshold, frames["web"]) if has_web else None
        for side, result in (("native", n), ("web", wm)):
            if result and side in scrims:
                result["scrim"] = scrims[side]
        row = {
            "slot": slot["id"],
            "scene": shot["scene"],
            "theme": shot["theme"],
            "backdrop": shot["backdrop"],
            "state": state,
            "native": n,
            "web": wm,
        }
        if n and wm:
            (nb, (nx, ny)), (wb, (wx, wy)) = n["_body"], wm["_body"]
            shared = np.zeros(backdrop.shape[:2], bool)
            other = np.zeros(backdrop.shape[:2], bool)
            shared[ny : ny + nb.shape[0], nx : nx + nb.shape[1]] = nb
            other[wy : wy + wb.shape[0], wx : wx + wb.shape[1]] = wb
            both = shared & other
            if both.sum() >= 12:
                nc, wc = native[both].mean(axis=0), web[both].mean(axis=0)
                row["body"] = {
                    "pixels": int(both.sum()),
                    "native": [round(v, 1) for v in nc.tolist()],
                    "web": [round(v, 1) for v in wc.tolist()],
                    "backdrop": [round(v, 1) for v in backdrop[both].mean(axis=0).tolist()],
                    "deltaE": round(delta_e2000(lab(nc), lab(wc)), 2),
                }
        for which, side in (("native", n), ("web", wm)):
            if side:
                side.pop("_body")
                for edge_name, record in side["sides"].items():
                    profiles.append({"slot": slot["id"], "theme": shot["theme"],
                                     "backdrop": shot["backdrop"], "state": state, "side": which,
                                     "edge": edge_name, **record.pop("_profile")})
                for edge_name, record in side.get("bend", {}).items():
                    profiles.append({"slot": slot["id"], "theme": shot["theme"],
                                     "backdrop": shot["backdrop"], "state": state, "side": which,
                                     "edge": f"bend.{edge_name}", "path": record.pop("_path")})
        if slot.get("web", True) is not None:
            native_crop = native[slot["y"] : slot["y"] + slot["h"], slot["x"] : slot["x"] + slot["w"]]
            web_crop = web[slot["y"] : slot["y"] + slot["h"], slot["x"] : slot["x"] + slot["w"]]
            side_by_side(native_crop, web_crop, crops / f"{slot['id']}-{name}{suffix}.png")
        rows.append(row)

# Opacity of each dimmed slot against its enabled twin, on each side.
by_key = {(r["slot"], r["theme"], r["backdrop"]): r for r in rows if r["state"] == "base"}
for row in rows:
    partner = next(
        (by_key[(o, row["theme"], row["backdrop"])] for o in twins(row["slot"])
         if (o, row["theme"], row["backdrop"]) in by_key),
        None,
    )
    if not partner:
        continue
    for side in ("native", "web"):
        mine, theirs = row[side], partner[side]
        if mine and theirs and theirs["strength"]:
            mine["opacity"] = round(mine["strength"] / theirs["strength"], 3)

# Native − web, each over its tolerance: the severity. Lengths are given in points and taken in
# pixels.
LENGTHS = {"width", "height", "radius", "ink.height", "ink.width", "ink.left", "ink.baseline",
           "ink.stroke", "shadow.reach"}
TOLERANCE = {
    "width": 1, "height": 1, "radius": 1,
    "ink.height": 0.5, "ink.width": 2, "ink.left": 1, "ink.baseline": 0.5, "ink.stroke": 0.15,
    "ink.colour": 3, "body.deltaE": 2,
    "edge.top.outline": 6, "edge.top.rim": 4, "edge.bottom.outline": 6, "edge.bottom.rim": 4,
    "shadow.depth": 2, "shadow.reach": 2, "opacity": 0.05, "scrim": 3,
    "sharp": 0.1, "bend.top.pull": 3, "bend.bottom.pull": 3, "bend.top.reach": 1.5,
    "bend.bottom.reach": 1.5,
}
TOLERANCE = {k: v * SCALE if k in LENGTHS else v for k, v in TOLERANCE.items()}


# Which measures mean something for which slots (by id prefix, the longest that matches): a label's
# ink is not read off a sidebar's rows, nor a rim off a switch's thumb, nor a body colour off a
# switch (its thumb on one side, its track on the other).
ALL = {"box", "radius", "ink", "body", "edge", "shadow", "opacity"}
APPLIES = {
    "button.": ALL, "press.button.": ALL, "picker.menu": ALL, "textfield": ALL,
    "searchfield": ALL,
    "toggle.checkbox": {"box", "opacity"},
    "toggle.switch": {"box", "radius", "opacity"},
    "press.toggle": {"box", "radius"},
    "slider": {"box", "opacity"}, "press.slider": {"box"},
    "stepper": {"box", "radius", "body"},
    "picker.segmented": {"box", "radius", "body", "opacity"},
    "press.segmented": {"box", "radius", "body"},
    "disclosure": {"box", "ink"}, "label": {"ink"},
    "glass.": {"box", "radius", "ink", "body", "edge", "shadow"},
    # Clear glass shows what lies behind it: how sharp, and how its edge bends it (lensing()).
    "glass.clear": {"box", "radius", "ink", "body", "edge", "shadow", "sharp", "bend"},
    "form.grouped": {"box", "body"}, "sidebar": {"box", "body"}, "toolbar.group": {"box", "body"},
    # iOS's bars: a navigation bar's round button and capsule, its search field, the tab bar.
    "toolbar.leading": {"box", "radius", "body", "edge", "shadow"},
    "toolbar.trailing": {"box", "radius", "body", "edge", "shadow"},
    "searchbar": {"box", "radius", "body"},
    "tabbar": {"box", "radius", "body", "edge", "shadow"},
    # A sheet's shadow fills the corners of its window's frame: its radius is not read.
    "sheet": {"box", "body", "shadow", "scrim"},
    "alert": {"box", "body", "shadow", "scrim"},
    "dialog": {"box", "body", "shadow", "scrim"},
    # A menu's shadow lies outside its window, which is all the screen capture reads of it.
    "menu": {"box", "radius", "body", "scrim"},
}


def applies(slot_id: str, metric: str) -> bool:
    prefix = max((p for p in APPLIES if slot_id.startswith(p)), key=len)
    family = {"width": "box", "height": "box"}.get(metric, metric.split(".")[0])
    return family in APPLIES[prefix]


def metrics(side: dict) -> dict:
    out = {k: side[k] for k in ("width", "height", "radius", "opacity") if k in side}
    if "scrim" in side:
        out["scrim"] = round(float(np.mean(side["scrim"])), 1)
    if "ink" in side:
        for k in ("height", "width", "left", "baseline", "stroke"):
            out[f"ink.{k}"] = side["ink"][k]
    for name in ("top", "bottom"):
        profile = side["edge"][name]
        out[f"edge.{name}.outline"] = profile[0]
        out[f"edge.{name}.rim"] = max(profile[1:], key=abs)
    if "shadow" in side:
        out["shadow.depth"] = side["shadow"]["depth"]
        out["shadow.reach"] = side["shadow"]["reach"]
    if "thumb" in side:
        out["thumb.width"] = side["thumb"]["width"]
        out["thumb.height"] = side["thumb"]["height"]
    if "track" in side:
        out["track.height"] = side["track"]["height"]
    if "sharp" in side:
        out["sharp"] = side["sharp"]
    for name, record in side.get("bend", {}).items():
        for key in ("pull", "reach"):
            if key in record:
                out[f"bend.{name}.{key}"] = record[key]
    for name, record in side.get("sides", {}).items():
        for key in ("hi", "line", "tint", "chroma", "shift", "face"):
            if record.get(key) is not None:
                out[f"{name}.{key}"] = record[key]
        for key, value in record.get("shadow", {}).items():
            out[f"{name}.shadow.{key}"] = value
    return out


findings = []
for row in rows:
    n, wm = row["native"], row["web"]
    if not (n and wm):
        continue
    mn, mw = metrics(n), metrics(wm)
    deltas = {}
    for key in mn.keys() & mw.keys():
        deltas[key] = round(mn[key] - mw[key], 3)
    if "ink" in n and "ink" in wm:
        deltas["ink.colour"] = round(
            delta_e2000(lab(np.array(n["ink"]["colour"])), lab(np.array(wm["ink"]["colour"]))), 2
        )
    if "body" in row:
        deltas["body.deltaE"] = row["body"]["deltaE"]
    if "track" in n and "track" in wm:
        deltas["track.deltaE"] = round(
            delta_e2000(lab(np.array(n["track"]["colour"])), lab(np.array(wm["track"]["colour"]))), 2
        )
    row["delta"] = deltas
    for key, value in deltas.items():
        if not math.isfinite(value) or not applies(row["slot"], key):
            continue
        # Colour is read over the flat backdrop only, where the background is smooth.
        if key == "body.deltaE" and row["backdrop"] != "flat":
            continue
        held = row["state"] not in ("base", row["slot"])
        findings.append(
            {
                "slot": row["slot"] + (f" [{row['state']}]" if held else ""),
                "metric": key, "delta": value,
                "native": mn.get(key, row.get("body", {}).get("native") if key == "body.deltaE"
                                 else n.get("ink", {}).get("colour")),
                "web": mw.get(key, row.get("body", {}).get("web") if key == "body.deltaE"
                              else wm.get("ink", {}).get("colour")),
                "theme": row["theme"], "backdrop": row["backdrop"], "state": row["state"],
                "severity": round(abs(value) / TOLERANCE[key], 2),
            }
        )

worst: dict = {}
for finding in findings:
    key = (finding["slot"], finding["metric"])
    if key not in worst or finding["severity"] > worst[key]["severity"]:
        worst[key] = finding
ranked = sorted(worst.values(), key=lambda f: -f["severity"])

(crops / "profiles.json").write_text(json.dumps(profiles))
Path(f"{stem}.json").write_text(
    json.dumps(
        {
            "os": manifest["os"],
            "accent": ACCENTS,
            "fidelity": fidelity,
            "tolerance": TOLERANCE,
            "ranked": ranked,
            "slots": rows,
        },
        indent=1,
        ensure_ascii=False,
    )
)


def fmt(value):
    if isinstance(value, list):
        return "(" + ", ".join(f"{v:.0f}" for v in value) + ")"
    if isinstance(value, float):
        return f"{value:g}"
    return str(value)


lines = [
    f"# {manifest['platform']} native A/B",
    "",
    f"{manifest['os']}, scale {SCALE:g} (lengths in pixels, tolerances a point's worth);"
    " system accent sRGB"
    f" {', '.join(f'{theme} {tuple(accent)}' for theme, accent in ACCENTS.items())}."
    " Native − web; severity is"
    " |delta| over the tolerance below. Colour (body ΔE2000) is read over the flat backdrop only.",
    "",
    "Noise floor: native capture vs backdrop where no control lies, after converting from the"
    " display profile to sRGB: max "
    + f"{max(f['native_max'] for f in fidelity):g}, p99 {max(f['native_p99'] for f in fidelity):g}"
    + f" levels; web max {max(f['web_max'] for f in fidelity):g}.",
    "",
    "Tolerances: " + ", ".join(f"{k} {v:g}" for k, v in TOLERANCE.items()) + ".",
    "",
    "## Ranked (worst theme and backdrop per slot and metric)",
    "",
    "| # | slot | metric | native | web | native − web | severity | where |",
    "|---|---|---|---|---|---|---|---|",
]
for i, f in enumerate(ranked, 1):
    where = f"{f['theme']}/{f['backdrop']}" + ("" if f["state"] == "base" else f"/{f['state']}")
    lines.append(
        f"| {i} | {f['slot']} | {f['metric']} | {fmt(f['native'])} | {fmt(f['web'])} |"
        f" {fmt(f['delta'])} | {f['severity']:g} | {where} |"
    )
lines += [
    "",
    "## Per slot (flat backdrop)",
    "",
    "| slot | theme | box N / W | radius N / W | ink h N / W | stroke N / W | body N / W (ΔE) |"
    " edge top rows 0–3 N / W | shadow N / W | opacity N / W |",
    "|---|---|---|---|---|---|---|---|---|---|",
]
for row in rows:
    if row["backdrop"] != "flat":
        continue
    n, wm = row["native"] or {}, row["web"] or {}

    def pair(get):
        a, b = get(n), get(wm)
        return f"{fmt(a) if a is not None else '–'} / {fmt(b) if b is not None else '–'}"

    def size(side):
        return f"{side['width']}×{side['height']}" if side else None

    body = row.get("body")
    colour = (
        f"{fmt(body['native'])} / {fmt(body['web'])} ({fmt(body['deltaE'])})" if body else "–"
    )
    lines.append(
        f"| {row['slot']}{'' if row['state'] == 'base' else ' (' + row['state'] + ')'} |"
        f" {row['theme']} |"
        f" {pair(size)} |"
        f" {pair(lambda s: s.get('radius'))} |"
        f" {pair(lambda s: s.get('ink', {}).get('height'))} |"
        f" {pair(lambda s: s.get('ink', {}).get('stroke'))} |"
        f" {colour} |"
        f" {pair(lambda s: s['edge']['top'] if s else None)} |"
        f" {pair(lambda s: s.get('shadow', {}).get('depth'))} |"
        f" {pair(lambda s: s.get('opacity'))} |"
    )
lines += [
    "",
    "## Sides (flat backdrop): highlight, dark line, colours parting, shadow",
    "",
    "Per side, native / web: `hi` the outer 2pt's brightest lift over the face, `line` the outermost"
    " point against the backdrop, `tint` blue − red over the outer 2pt less the face's, `chroma` the"
    " largest |blue − red| there, `shift` (pt) red's lift centred less blue's, the shadow outside:"
    " deepest level @ how far out (pt), reach (pt), and `face` the shape 8 to 12pt in against the"
    " backdrop.",
    "",
    "| slot | theme | side | hi N / W | line N / W | tint N / W | chroma N / W | shift N / W |"
    " shadow N / W | face N / W |",
    "|---|---|---|---|---|---|---|---|---|---|",
]
for row in rows:
    if row["backdrop"] != "flat":
        continue
    n, wm = row["native"] or {}, row["web"] or {}
    for name in ("top", "bottom", "left", "right"):
        a, b = n.get("sides", {}).get(name), wm.get("sides", {}).get(name)
        if not (a and b):
            continue

        def both(key):
            return f"{fmt(a.get(key)) if a.get(key) is not None else '–'} /" \
                   f" {fmt(b.get(key)) if b.get(key) is not None else '–'}"

        def shade(side):
            sh = side.get("shadow")
            return f"{fmt(sh['depth'])}@{fmt(sh['at'])} r{fmt(sh['reach'])}" if sh else "–"

        lines.append(
            f"| {row['slot']}{'' if row['state'] == 'base' else ' (' + row['state'] + ')'} |"
            f" {row['theme']} | {name} | {both('hi')} | {both('line')} | {both('tint')} |"
            f" {both('chroma')} | {both('shift')} | {shade(a)} / {shade(b)} | {both('face')} |"
        )
lines += [
    "",
    "## Lensing (picture backdrop): how sharp, how the edge bends",
    "",
    "Per glass shape, native / web: `sharp` the face's detail over the backdrop's (1 every line"
    " shown, less blurred); along its top and bottom, `pull` how much further in it shows what lies"
    " 4pt in (D(4), pt) and `reach` how far in the bend is 2pt or more (pt).",
    "",
    "| slot | theme | sharp N / W | top pull N / W | top reach N / W | bottom pull N / W |"
    " bottom reach N / W |",
    "|---|---|---|---|---|---|---|",
]
for row in rows:
    n, wm = row["native"] or {}, row["web"] or {}
    if "sharp" not in n and "sharp" not in wm:
        continue

    def lens(side, *path):
        value = side
        for key in path:
            value = value.get(key, {}) if isinstance(value, dict) else {}
        return fmt(value) if value != {} else "–"

    lines.append(
        f"| {row['slot']} | {row['theme']} | {lens(n, 'sharp')} / {lens(wm, 'sharp')} |"
        + "".join(f" {lens(n, 'bend', e, k)} / {lens(wm, 'bend', e, k)} |"
                  for e in ("top", "bottom") for k in ("pull", "reach"))
    )
Path(f"{stem}.md").write_text("\n".join(lines) + "\n")
print(f"{len(rows)} slot captures, {len(ranked)} findings; worst: "
      + "; ".join(f"{f['slot']} {f['metric']} {fmt(f['delta'])}" for f in ranked[:5]))
