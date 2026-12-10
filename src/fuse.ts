import { mapValues } from './display.js'
import {
  decodedAll,
  mapCanvas,
  materialKey,
  mixRest,
  neutralOf,
  rimShade,
  rimWidth,
  writer,
  type Lens,
  type LensMap,
} from './lens.js'
import { profile, rimDrawn, themed, type Material } from './material.js'

/** A member of a glass group: its box and its corner, in the group's coordinates (pt). */
export interface Shape {
  x: number
  y: number
  width: number
  height: number
  radius: number
}
/**
 * A group's glass: its maps (lens.ts) and its coverage (its `cut`, one image), painted over
 * `box` (in the shapes' coordinates, pt), which holds the shapes and as far as their fusing reaches
 * past them.
 */
export interface Fused extends Lens {
  cut: LensMap
  box: { x: number; y: number; width: number; height: number }
}

// A rounded rectangle's signed distance at (x, y) and its gradient: straight off a side, or off a
// corner's centre, `corner` its corner (roundedDistance's field, with its normal).
function rounded(x: number, y: number, shape: Shape, corner: number) {
  const px = x - shape.x - shape.width / 2,
    py = y - shape.y - shape.height / 2,
    qx = Math.abs(px) - shape.width / 2 + corner,
    qy = Math.abs(py) - shape.height / 2 + corner
  if (qx > 0 && qy > 0) {
    const length = Math.sqrt(qx * qx + qy * qy)
    return [length - corner, (Math.sign(px) * qx) / length, (Math.sign(py) * qy) / length] as const
  }
  return qx > qy
    ? ([qx - corner, Math.sign(px), 0] as const)
    : ([qy - corner, 0, Math.sign(py)] as const)
}

/*
 * The members' fields joined by the normalised quadratic smooth minimum, k = spacing / 4:
 * smin(a, b) = min(a, b) − h²·k, h = max(4k − |a − b|, 0) / 4k. Facing sides bulge toward each
 * other once they are closer than the spacing and join once closer than half of it, as SwiftUI's
 * GlassEffectContainer(spacing:) joins its glass. Its gradient is (1 − h/2)·∇a + (h/2)·∇b (a the
 * nearer), and the same weights blend each member's corner and short side, so a pixel of the bridge
 * bends and is lit as a member that size would be. Members a spacing and more apart keep their own
 * field exactly, and their glass is what each would be alone.
 */
function join(
  x: number,
  y: number,
  shapes: readonly Shape[],
  corners: readonly number[],
  spacing: number,
) {
  let d = 0,
    gx = 0,
    gy = 0,
    radius = 0,
    short = 0,
    middle = 0
  shapes.forEach((shape, index) => {
    const [a, ax, ay] = rounded(x, y, shape, corners[index]!),
      size = Math.min(shape.width, shape.height)
    if (!index) {
      ;[d, gx, gy, radius, short, middle] = [a, ax, ay, shape.radius, size, size]
      return
    }
    const h = spacing > 0 ? Math.max(spacing - Math.abs(d - a), 0) / spacing : 0,
      kept = d < a ? 1 - h / 2 : h / 2,
      taken = 1 - kept,
      tied = !h && a === d
    d = Math.min(d, a) - (h * h * spacing) / 4
    gx = kept * gx + taken * ax
    gy = kept * gy + taken * ay
    radius = kept * radius + taken * shape.radius
    short = kept * short + taken * size
    // The short side a bend toward the middle reads (material.ts, `middle`): blended as `short`
    // is, but where two members' edges coincide with no spacing to blend over, the larger's,
    // whichever came first. With no spacing it steps where one member's edge takes over.
    middle = tied ? Math.max(middle, size) : kept * middle + taken * size
  })
  return { d, gx, gy, radius, short, middle }
}

const fusions = new Map<string, Fused>(),
  keptFusions = 96

/*
 * A group's glass, painted whole from its members' joined field: the bend inward along the normal
 * of the field joined from the rounder shapes (Bend.turn), as deep as the lens says for the depth
 * −d/|∇d| (the field's distance where it joins is not a distance; divided by its gradient it is
 * one again), and the rim by the material's own law at that depth and the field's normal, as
 * lens.ts paints a lone glass; then its coverage, 0.5 − (d/|∇d|)·scale device pixels in alpha,
 * which cuts the glass to the joined outline (chain.ts). Painted once for each set of shapes,
 * spacing, material, theme and display (a spring's frames each once, before it plays: group.ts).
 */
export function fuse(
  shapes: readonly Shape[],
  spacing: number,
  material: Material,
  look: 'light' | 'dark',
  space: string | undefined,
): Fused {
  // The device's own ratio, not only the map's scale: a rim's band is a device pixel wide.
  const key = `${devicePixelRatio}/${space}/${look}/${spacing}/${materialKey(material)}/${shapes
    .map((shape) => [shape.x, shape.y, shape.width, shape.height, shape.radius].join(','))
    .join(';')}`
  const cached = fusions.get(key)
  if (cached) {
    // Most recently used last: the least recently used leaves first.
    fusions.delete(key)
    fusions.set(key, cached)
    return cached
  }
  // The bounds, and past them the reach of the bulge (at most k) and a point for the edge's half
  // pixel and the smoothing after the bend; on whole points, so its pixels lie on the page's.
  const margin = Math.ceil(spacing / 4) + 2,
    left = Math.floor(Math.min(...shapes.map((member) => member.x)) - margin),
    top = Math.floor(Math.min(...shapes.map((member) => member.y)) - margin),
    box = {
      x: left,
      y: top,
      width:
        Math.ceil(Math.max(...shapes.map((member) => member.x + member.width)) + margin) - left,
      height:
        Math.ceil(Math.max(...shapes.map((member) => member.y + member.height)) + margin) - top,
    }
  const result = paintFused(shapes, spacing, material, look, space, box)
  fusions.set(key, result)
  if (fusions.size > keptFusions) fusions.delete(fusions.keys().next().value!)
  return result
}

// The joined glass of `shapes` painted over `box`.
function paintFused(
  shapes: readonly Shape[],
  spacing: number,
  material: Material,
  look: 'light' | 'dark',
  space: string | undefined,
  box: Fused['box'],
): Fused {
  const scale = Math.min(3, Math.max(2, Math.ceil(devicePixelRatio)))
  const bend = material.bend,
    rim = material.rim,
    shape = bend && profile(bend.profile),
    parted = material.dispersion && {
      red: profile(material.dispersion.red),
      blue: profile(material.dispersion.blue),
    }
  const table = rim?.mode === 'table' ? themed(rim.table, look) : undefined
  // Where a lone member's map keeps its neutral face: past its bend's and its rim's reach.
  const depth = Math.max(
    ...shapes.map((member) => {
      const half = Math.min(member.width, member.height) / 2,
        reach = Math.max(
          shape?.reach(member.radius, half) ?? 0,
          parted?.red.reach(member.radius, half) ?? 0,
          parted?.blue.reach(member.radius, half) ?? 0,
        ),
        widths = rim?.mode === 'table' && rimWidth(rim.width, member.width, member.height)
      const rimReach = !rimDrawn(material, member.width, member.height)
        ? 0
        : table && widths
          ? widths.band + (table.fade - table.depths[0]!) * widths.tail
          : (rim as { radial: readonly (readonly [number, number])[] }).radial.at(-1)![0]
      return Math.max(reach + 2, rimReach + 1 / scale)
    }),
  )
  const corners = shapes.map((member) => member.radius),
    turned = shapes.map((member) =>
      Math.min(member.radius * (bend?.turn ?? 1), member.width / 2, member.height / 2),
    )
  const values = mapValues(space),
    neutral = (blue: number, alpha: number) => neutralOf(values, blue, alpha),
    write = writer(values),
    canvas = (fill: readonly number[]) =>
      mapCanvas(Math.round(box.width * scale), Math.round(box.height * scale), fill)
  // The main map, then red's and blue's own bends (their blue unused, their alpha whole), each to
  // the scale of its largest bend.
  const halfOf = (member: Shape) => Math.min(member.width, member.height) / 2
  const span = (extra?: ReturnType<typeof profile>) =>
    2 *
    Math.max(
      1,
      // Each bend's own most over the members, added: where members join, the corner and the short
      // side are blends of theirs, and one bend's most need not lie where the other's does.
      Math.max(...shapes.map((member) => shape?.bend(0, member.radius, halfOf(member)) ?? 0)) +
        (extra
          ? Math.max(
              ...shapes.map((member) => Math.abs(extra.bend(0, member.radius, halfOf(member)))),
            )
          : 0),
    )
  const maps = [
    { ...canvas(neutral(mixRest, 128)), span: span(), extra: undefined },
    ...(parted
      ? [parted.red, parted.blue].map((extra) => ({
          ...canvas(neutral(0.5, 255)),
          span: span(extra),
          extra,
        }))
      : []),
  ]
  const covered = canvas([255, 255, 255, 0])
  const { image } = maps[0]!
  for (let j = 0; j < image.height; j++)
    for (let i = 0; i < image.width; i++) {
      const x = box.x + (i + 0.5) / scale,
        y = box.y + (j + 0.5) / scale,
        field = join(x, y, shapes, corners, spacing),
        distance = field.d / Math.hypot(field.gx, field.gy),
        coverage = Math.max(0, Math.min(1, 0.5 - distance * scale))
      covered.image.data[(j * image.width + i) * 4 + 3] = Math.round(255 * coverage)
      if (distance > 1 / scale || -distance > depth) continue
      const bent = shape ? shape.bend(-distance, field.radius, field.middle / 2) : 0,
        normal = join(x, y, shapes, turned, spacing),
        length = Math.hypot(normal.gx, normal.gy),
        nx = normal.gx / length,
        ny = normal.gy / length
      const drawn = rimDrawn(material, field.short, field.short) ? rim : undefined,
        widths =
          drawn?.mode === 'table' ? rimWidth(drawn.width, field.short, field.short) : undefined
      const { blue, alpha } = rimShade(
        drawn,
        drawn && table,
        widths,
        -distance,
        field.gx,
        field.gy,
        coverage,
      )
      for (const { image: target, span, extra } of maps) {
        const along =
            (extra ? bent + extra.bend(-distance, field.radius, field.middle / 2) : bent) / span,
          own = target === image
        write(target, i, j, along * nx, along * ny, own ? blue[0]! : 0.5, own ? alpha : 255)
      }
    }
  const whole = { offset: 0, length: null, end: false }
  const cut = ({ map, context, image: data }: ReturnType<typeof mapCanvas>) => {
    context.putImageData(data, 0, 0)
    return map.toDataURL()
  }
  const [main, red, blue] = maps.map((map): LensMap => ({
    pieces: [{ href: cut(map), x: whole, y: whole }],
    span: map.span,
  }))
  const coverage = cut(covered)
  return {
    ...main!,
    ...(red && blue && { red, blue }),
    band: Infinity,
    pad: 0,
    cut: { pieces: [{ href: coverage, x: whole, y: whole }], span: 0 },
    box,
    decoded: decodedAll([
      coverage,
      ...[main!, red, blue].flatMap((map) => (map?.pieces ?? []).map((piece) => piece.href)),
    ]),
  }
}
