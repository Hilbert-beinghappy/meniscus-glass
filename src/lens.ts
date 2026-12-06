import { dockLens, dockRim } from './dock.js'
import { mapValues } from './display.js'

/*
 * The lens. The bend always samples from further inside, along the inward normal: a pixel at depth
 * d shows what lies D(d) deeper, up to the band's width, so the band shows the strip just inside it
 * mirrored and pressed together, as the rounded rim of real glass reflects it. Three lenses:
 *   pane: the Dock's (dock.ts), for panes, toolbars, cards, sheets and buttons; it takes the
 *     Dock's colour and rim;
 *   lens: a control held under the finger, the clear lens of WWDC25 219: the rim, no colour;
 *   slider: a held slider's thumb (slider-v2.md §3.2): a rim a tenth of the radius wide showing
 *     what lies 0.6 of the radius in; it draws no rim and no colour (its own stylesheet does).
 * Near a corner the bend follows a rounder shape (the normal of a corner `turn` times as large).
 */
interface Shape {
  /** How far a pixel at depth `d` (CSS px) from the edge samples deeper, for a corner `radius`. */
  bend(d: number, radius: number): number
  /** Where the band ends. */
  reach(radius: number): number
  turn: number
}
const exponential = (amplitude: number, decay: number, width: number): Shape => ({
  bend: (d) =>
    d >= width ? 0 : amplitude * (Math.exp(-Math.max(0, d) / decay) - Math.exp(-width / decay)),
  reach: () => width,
  turn: 1.4,
})
const power = (band: number, pull: number, profile: number, least: number): Shape => ({
  bend: (d, radius) => {
    const width = Math.max(least, band * radius),
      t = Math.max(0, d) / width
    return t >= 1 ? 0 : pull * width * (1 - t) ** profile
  },
  reach: (radius) => Math.max(least, band * radius),
  turn: 1,
})
const shapes = {
  pane: exponential(dockLens.amplitude, dockLens.decay, dockLens.width),
  lens: power(0.19, 2.16, 4, 3),
  slider: power(0.1, 6, 0.5, 1),
} satisfies Record<string, Shape>
export type LensName = keyof typeof shapes

/** How a piece of glass bends, is lit and blurred. */
export interface GlassOptions {
  lens: LensName
  /**
   * A pane that carries text, blurred and lit by its short side: blurred as Apple's clear glass
   * blurs a pane of its size, and past 200pt across read as a sheet of glass the window floats,
   * with no rim (only its lens bends the picture at the border).
   */
  sized?: boolean
  /** The rim as wide as the Dock's own, rather than the thinner default. */
  dockRim?: boolean
}

/*
 * The rim (dock.ts): what the lens shows, mixed toward black and lifted by the same levels on red,
 * green and blue, so it keeps its colour. Only panes take the Dock's colour; a held control stays
 * clear.
 */
export const toned = (options: GlassOptions) => options.lens === 'pane'
export const rimmed = (options: GlassOptions, width: number, height: number) =>
  options.lens !== 'slider' && !(options.sized && Math.min(width, height) > 200)

/*
 * The rim's width (dock.ts), thinner than the Dock's: its bright band one device pixel, its tail
 * pressed to 0.15 of the Dock's depth on a control 28pt or less across its short side, rising to
 * 0.45 at 48pt and above, so a small control's rim is a one-pixel line; or the Dock's own.
 */
const rimWidth = (options: GlassOptions, width: number, height: number) =>
  options.dockRim
    ? { band: 1, tail: 1 }
    : {
        band: 1 / devicePixelRatio,
        tail: Math.min(0.45, Math.max(0.15, 0.15 + (0.3 * (Math.min(width, height) - 28)) / 20)),
      }

/*
 * A pane that carries text is blurred as Apple's clear glass blurs a pane of its size, measured on
 * NSGlassEffectView over the same pictures (the native captures, fitted with a Gaussian and a
 * straight tone): 10pt for a pane 42pt across its short side, 20pt for 148pt and 245pt, every
 * picture alike; so σ = min(20, 0.24 × the short side), in pt. Other glass keeps the Dock's 2pt.
 */
export const paneBlur = (short: number) => Math.round(2 * Math.min(20, 0.24 * short)) / 2

export function roundedDistance(x: number, y: number, hx: number, hy: number, radius: number) {
  const qx = Math.abs(x) - hx + radius,
    qy = Math.abs(y) - hy + radius
  return (qx > 0 && qy > 0 ? Math.sqrt(qx * qx + qy * qy) : Math.max(qx, qy)) - radius
}

// Where a piece of the bend map lies along one side of the glass, in CSS pixels: `offset` from
// the start (or from the end), `length` long, or all that lies between two offsets when null.
interface Span {
  offset: number
  length: number | null
  end: boolean
}
export const place = (span: Span, size: number) =>
  [
    span.end ? size - span.offset : span.offset,
    Math.max(0, span.length ?? size - 2 * span.offset),
  ] as const
export interface Lens {
  /** The bend across (x) and down (y) and the rim's mix and levels, cut into pieces. */
  pieces: { href: string; x: Span; y: Span }[]
  /** The bend map's full scale: the largest bend, twice over (a map value runs ±0.5 of it). */
  span: number
  /**
   * Whether its pieces are decoded. A filter laid before its images have loaded reads an empty map
   * (no bend, the rim's levels all −128) for as long as they take, which a slow machine shows as a
   * dark flash: the glass is laid once they are.
   */
  decoded: Promise<void>
}
const lenses = new Map<string, Lens>(),
  keptLenses = 64
// The rim's mix toward black where there is none, in the map's blue.
export const mixRest = 0.25

/*
 * A rounded rectangle's bend and light depend only on the edge's direction and the distance to
 * it, the same all along a straight edge. So a glass is painted once as a tile just larger than
 * its corners along each side it is longer than that, and put together in the filter from the
 * tile's corners and edges over a neutral face. A new size only moves the pieces; nothing is
 * painted again.
 *
 * The bend is painted at no less than 2x and dithered: a strong bend from a coarse 8-bit map steps
 * a pixel at a time into dashed rings near the rim.
 */
export function lens(
  width: number,
  height: number,
  radius: number,
  options: GlassOptions,
  look: 'light' | 'dark',
  space: string | undefined,
): Lens {
  const scale = Math.min(3, Math.max(2, Math.ceil(devicePixelRatio))),
    shape: Shape = shapes[options.lens],
    reach = shape.reach(radius)
  // The rounder shape whose normal the bend follows near a corner.
  const turned = Math.min(radius * shape.turn, width / 2, height / 2),
    border = Math.ceil(Math.max(turned, reach) + 2),
    tile = 2 * border + 1
  const across = width > tile,
    down = height > tile
  const w = across ? tile : width,
    h = down ? tile : height
  const edged = rimmed(options, width, height),
    rimShape = rimWidth(options, width, height)
  const key = `${w}/${h}/${radius}/${options.lens}/${scale}/${space}/${look}/${edged}/${rimShape.band}/${rimShape.tail}`
  const cached = lenses.get(key)
  if (cached) {
    // Most recently used last: the least recently used leaves first.
    lenses.delete(key)
    lenses.set(key, cached)
    return cached
  }
  const hx = w / 2,
    hy = h / 2,
    values = mapValues(space)
  // The outward normal of a rounded rectangle with corners `corner`: straight off a side, or off
  // a corner's centre.
  const normal = (x: number, y: number, corner: number) => {
    const qx = Math.abs(x) - hx + corner,
      qy = Math.abs(y) - hy + corner
    if (qx > 0 && qy > 0) {
      const length = Math.sqrt(qx * qx + qy * qy)
      return [(Math.sign(x) * qx) / length, (Math.sign(y) * qy) / length] as const
    }
    return qx > qy ? ([Math.sign(x), 0] as const) : ([0, Math.sign(y)] as const)
  }
  const span = 2 * Math.max(1, shape.bend(0, radius))
  // One map over the tile: the bend inward, as far as the lens says for this depth, along the
  // rounder shape's normal, across in red and down in green; the rim (dock.ts) by the outward
  // normal's angle and the depth, its mix toward black in blue (as 0.25 + mix, so that it can be
  // less than none), the three made (display.ts) to read as meant where the display converts them,
  // and its added levels in alpha as 128 + levels (which no colour management touches). The rim's
  // outermost pixel is covered only partly, which smooths the curve. Only pixels from just outside
  // the edge to just past the band are visited: the face keeps the neutral value.
  const rest = values(0.5, 0.5, mixRest).map((value) => Math.round(value * 255))
  const map = document.createElement('canvas')
  map.width = Math.max(1, Math.round(w * scale))
  map.height = Math.max(1, Math.round(h * scale))
  const context = map.getContext('2d')!,
    image = context.createImageData(map.width, map.height)
  new Uint32Array(image.data.buffer).fill(
    new Uint32Array(new Uint8ClampedArray([rest[0]!, rest[1]!, rest[2]!, 128]).buffer)[0]!,
  )
  for (let j = 0; j < image.height / 2; j++)
    for (let i = 0; i < image.width / 2; i++) {
      const x = (i + 0.5) / scale - hx,
        y = (j + 0.5) / scale - hy,
        distance = roundedDistance(x, y, hx, hy, radius)
      if (distance > 1 / scale || -distance > reach + 2) continue
      const amount = shape.bend(-distance, radius) / span,
        [nx, ny] = normal(x, y, turned)
      const [rx, ry] = normal(x, y, radius),
        coverage = Math.max(0, Math.min(1, 0.5 - distance * scale))
      const rim = edged
        ? dockRim(
            look,
            Math.atan2(Math.abs(rx), Math.abs(ry)),
            -distance,
            rimShape.band,
            rimShape.tail,
          )
        : { mix: 0, add: 0 }
      // All four quadrants share their depth and rim. Mirror the bend's direction, retaining
      // each pixel's own dither so the maps remain the same down to their individual bytes.
      const blue = mixRest + rim.mix * coverage,
        alpha = Math.round(128 + rim.add * coverage)
      const pixel = (col: number, row: number, dx: number, dy: number) => {
        const k = (row * image.width + col) * 4
        const noise = (((k * 2654435761) >>> 0) / 4294967296 - 0.5) / 255
        const shown = values(0.5 - dx + noise, 0.5 - dy - noise, blue)
        image.data[k] = Math.round(shown[0] * 255)
        image.data[k + 1] = Math.round(shown[1] * 255)
        image.data[k + 2] = Math.round(shown[2] * 255)
        image.data[k + 3] = alpha
      }
      const right = image.width - i - 1,
        bottom = image.height - j - 1,
        dx = amount * nx,
        dy = amount * ny
      pixel(i, j, dx, dy)
      pixel(right, j, -dx, dy)
      pixel(i, bottom, dx, -dy)
      pixel(right, bottom, -dx, -dy)
    }
  context.putImageData(image, 0, 0)
  // Each axis cut into its start, a middle one CSS pixel long that stretches along a straight
  // side, and its end; or kept whole where the glass is no longer than its tile.
  const cuts = (sliced: boolean, size: number) =>
    sliced
      ? ([
          [0, border * scale, { offset: 0, length: border, end: false }],
          [border * scale, scale, { offset: border, length: null, end: false }],
          [(border + 1) * scale, border * scale, { offset: border, length: border, end: true }],
        ] as const)
      : ([[0, size, { offset: 0, length: null, end: false }]] as const)
  // Every piece, the face too: the map's alpha is laid over nothing, so it is all there is.
  const pieces: Lens['pieces'] = []
  for (const [sx, sw, x] of cuts(across, map.width))
    for (const [sy, sh, y] of cuts(down, map.height)) {
      const canvas = document.createElement('canvas')
      canvas.width = sw
      canvas.height = sh
      canvas.getContext('2d')!.drawImage(map, sx, sy, sw, sh, 0, 0, sw, sh)
      pieces.push({ href: canvas.toDataURL(), x, y })
    }
  const result: Lens = {
    pieces,
    span,
    decoded: Promise.all(
      pieces.map((piece) => {
        const image = new Image()
        image.src = piece.href
        return image.decode()
      }),
    ).then(() => undefined),
  }
  lenses.set(key, result)
  // Glass that is no longer than its tile has maps of its own size: kept for the sizes in use.
  if (lenses.size > keptLenses) lenses.delete(lenses.keys().next().value!)
  return result
}
