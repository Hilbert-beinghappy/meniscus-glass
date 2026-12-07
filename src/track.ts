import { glassFilter, type GlassFilter } from './chain.js'
import { appearanceAttributes, gpuCompositing, opaque, theme } from './environment.js'
import { installGlassFilters } from './filters.js'
import { paintFused, type Fused, type Shape } from './fuse.js'
import { decodedAll, materialKey, type Lens, type LensMap } from './lens.js'
import { blurOf, themed, type Material } from './material.js'
import { materials, type MaterialId } from './materials.js'

export interface TrackOptions {
  /** The track's glass while the thumb is held: the thumb's own material. */
  material: MaterialId | Material
  /** How near the thumb's side the track begins to swell toward it (pt), as a group's spacing. */
  spacing: number
  /** The held thumb's height (pt): the round side the track joins. */
  thumb: number
}
export interface GlassTrack {
  /**
   * Lays the thumb between `left` and `right` (pt from the track's left end, past either end
   * too) and shows the track's glass as strongly as `strength`, 0–1: none at 0, its bend and its
   * opacity rising with it.
   */
  slide(left: number, right: number, strength: number): void
  dispose(): void
}

/*
 * A straight track joined by a thumb that slides along it is the same glass wherever the thumb
 * is, moved: away from the track's ends, the field near each of the thumb's sides depends only on
 * how far a point lies from that side. So the track's glass is painted once, in pieces that the
 * filter lays side by side (as lens.ts lays a glass's tile), each painted with fuse.ts's field less
 * the thumb's inside (paintFused's hole), all to the same span:
 *   cap        the track's end and a point past it, with nothing near;
 *   column     one point of straight track, stretched between a cap and a side;
 *   side       a side of the thumb, the track on beyond it, from `reach` outside it to `inner`
 *              inside it (no further than any thumb is half wide, so two never overlap);
 *   end        where a side comes within `reach` of a cap, the cap and the side together, one for
 *              each device pixel the side can lie at, until the track's end lies `spacing` within
 *              the thumb; from as far outside the side as it swells (k, a point more), or the cap's
 *              margin, to `inner` within it.
 * The thumb is a capsule as tall as it is held, its side wherever the thumb's is: smaller as it is
 * pressed or stretched as it is dragged, the side's glass lies within 0.9pt of its outline.
 */
interface Piece {
  /** Its maps (main, red and blue where the colours part) and its coverage. */
  hrefs: readonly string[]
}
interface Atlas {
  /** How far past a track's end its cap is painted; how far the glass can reach past it; how far
   * above and below its middle. */
  margin: number
  beyond: number
  band: number
  reach: number
  cap: number
  inner: number
  /** Where an end piece lies, inward from the end, for a side `at` from it. */
  ending(at: number): readonly [number, number]
  scale: number
  span: Lens['span']
  spans: { red?: number; blue?: number }
  left: { cap: Piece; column: Piece; side: Piece; ends: Piece[] }
  right: { cap: Piece; column: Piece; side: Piece; ends: Piece[] }
  decoded: Promise<void>
}

const whole = { offset: 0, length: null, end: false }
const atlases = new Map<string, Promise<Atlas>>(),
  keptAtlases = 8,
  far = 1e5

async function paintAtlas(
  height: number,
  radius: number,
  options: { spacing: number; thumb: number },
  material: Material,
  look: 'light' | 'dark',
  space: string | undefined,
): Promise<Atlas> {
  const scale = Math.min(3, Math.max(2, Math.ceil(devicePixelRatio))),
    { spacing } = options,
    r = options.thumb / 2,
    margin = 2,
    band = Math.ceil(r) + 2,
    // Where the swelling joins straight track again, and how far within the thumb it climbs its side.
    reach = spacing + 2,
    inner = Math.ceil(r - Math.sqrt(Math.max(0, r * r - (spacing + height / 2) ** 2)) + 1),
    cap = Math.ceil(radius) + 1,
    swell = Math.ceil(spacing / 4) + 1,
    beyond = spacing + 1 + swell,
    ending = (at: number) => [Math.min(-margin, at - swell), at + inner] as const
  // Tracks and thumbs reaching `far` one way: from 0 rightward (+1) or leftward (−1).
  const track = (toward: 1 | -1 | 0): Shape => ({
      x: toward === 1 ? 0 : toward === -1 ? -far : -far / 2,
      y: -height / 2,
      width: far,
      height,
      radius,
    }),
    thumb = (at: number, toward: 1 | -1): Shape => ({
      x: toward === 1 ? at : at - far,
      y: -r,
      width: far,
      height: 2 * r,
      radius: r,
    })
  // A piece at a time while the page is idle: the slider needs none until it is held, and painting
  // them all at once would hold the page up for 60–250ms.
  let deadline: IdleDeadline | undefined
  const paint = async (rail: Shape, side: Shape, from: number, width: number): Promise<Piece> => {
    if (!deadline || deadline.timeRemaining() < 2)
      deadline = await new Promise<IdleDeadline>((resolve) => requestIdleCallback(resolve))
    const fused: Fused = paintFused(
      [rail, side],
      spacing,
      material,
      look,
      space,
      { x: from, y: -band, width, height: 2 * band },
      side,
    )
    return {
      hrefs: [fused, fused.red, fused.blue, fused.cut]
        .filter((map): map is LensMap => !!map)
        .map((map) => map.pieces[0]!.href),
    }
  }
  // A thumb far off, for the pieces with no thumb near: every piece is painted to the same span.
  const away = (toward: 1 | -1) => thumb(toward * far, toward)
  const ends = async (toward: 1 | -1) => {
    const pieces: Piece[] = [],
      count = Math.round((cap + reach + spacing + 1) * scale)
    for (let k = 0; k < count; k++) {
      // The side `at` from the end, inward.
      const at = cap + reach - (k + 1) / scale,
        [from, to] = ending(at)
      pieces.push(
        await (toward === 1
          ? paint(track(1), thumb(at, 1), from, to - from)
          : paint(track(-1), thumb(-at, -1), -to, to - from)),
      )
    }
    return pieces
  }
  const left = {
      cap: await paint(track(1), away(1), -margin, cap + margin),
      column: await paint(track(1), away(1), cap, 1),
      side: await paint(track(0), thumb(0, 1), -reach, reach + inner),
      ends: await ends(1),
    },
    right = {
      cap: await paint(track(-1), away(-1), -cap, cap + margin),
      column: await paint(track(-1), away(-1), -cap - 1, 1),
      side: await paint(track(0), thumb(0, -1), -inner, reach + inner),
      ends: await ends(-1),
    }
  const all = [left, right].flatMap(({ cap, column, side, ends }) => [cap, column, side, ...ends])
  const sample = paintFused([track(0), away(1)], spacing, material, look, space, {
    x: 0,
    y: 0,
    width: 1,
    height: 1,
  })
  return {
    margin,
    band,
    reach,
    cap,
    inner,
    scale,
    span: sample.span,
    spans: { red: sample.red?.span, blue: sample.blue?.span },
    left,
    right,
    beyond,
    ending,
    decoded: decodedAll(all.flatMap((piece) => piece.hrefs)),
  }
}

/**
 * Makes a slider's `track` glass that its thumb bulges out of while held, as a glass group joins
 * its members (fuse.ts), the thumb keeping its own glass: a plate just after the track (before
 * the thumb), its glass the track's and the swelling toward the thumb, cut where the thumb is.
 * The track is positioned within the slider, as the plate is; the slider draws the thumb over it.
 * Painted once for the track's height, the thumb's and the material, theme and display; sliding
 * writes only where its pieces lie (and which `end` piece shows, near an end).
 */
export function attachGlassTrack(track: HTMLElement, options: TrackOptions): GlassTrack {
  const material: Material =
    typeof options.material === 'string' ? materials[options.material] : options.material
  let latest = { left: 0, right: 0, strength: 0 }
  const handle: GlassTrack = {
    slide(left, right, strength) {
      latest = { left, right, strength }
    },
    dispose() {},
  }
  if (!CSS.supports('backdrop-filter', 'url(#glass)')) return handle
  installGlassFilters()
  const root = document.documentElement
  const plate = document.createElement('div')
  plate.dataset.glassTrack = ''
  plate.setAttribute('aria-hidden', 'true')
  plate.style.cssText =
    'position:absolute;margin:0;box-sizing:border-box;pointer-events:none;backdrop-filter:none;opacity:0'
  track.after(plate)
  // The atlas shown, the track's length, and whether its glass shows; its filter, made the first
  // time it shows (a slider never held has none), and the tone and display that filter takes.
  let atlas: Atlas | undefined,
    filter: GlassFilter | undefined,
    looked: Parameters<GlassFilter['look']> = [undefined, undefined],
    wanted: Promise<Atlas> | undefined,
    length = 0,
    shown = false,
    live = true
  const quiet = () => {
    if (!shown) return
    shown = false
    plate.style.backdropFilter = 'none'
    plate.style.opacity = '0'
    delete track.dataset.refracting
  }
  /*
   * Each side's three slots, as spans inward from its end: its cap, the column up to the side and
   * the side; or, near the end, the end piece for the device pixel the side lies at (none once the
   * end lies deeper within the thumb), the column and the side laid empty.
   */
  const lay = () => {
    const { left, right, strength } = latest
    if (!atlas || !strength || opaque()) return quiet()
    const { margin, beyond, reach, cap, inner, scale, ending } = atlas,
      snap = (value: number) => Math.round(value * scale) / scale,
      slots: { piece: Piece; x: number; width: number }[] = []
    for (const [pieces, a, mirrored] of [
      [atlas.left, snap(left), false],
      [atlas.right, length - snap(right), true],
    ] as const) {
      const k = Math.round((cap + reach - a) * scale) - 1,
        end = pieces.ends[k],
        [from, to] = ending(a)
      const spans: [Piece, number, number][] =
        k >= 0
          ? [
              [end ?? pieces.cap, from, end ? to : from],
              [pieces.column, cap, cap],
              [pieces.side, a - reach, a - reach],
            ]
          : [
              [pieces.cap, -margin, cap],
              [pieces.column, cap, a - reach],
              [pieces.side, a - reach, a + inner],
            ]
      for (const [piece, from, to] of spans)
        slots.push({ piece, x: mirrored ? length - to : from, width: to - from })
    }
    const maps = atlas.left.cap.hrefs.length
    const map = (k: number): LensMap => ({
      pieces: slots.map(({ piece }) => ({ href: piece.hrefs[k]!, x: whole, y: whole })),
      span: 0,
    })
    const lens: Lens = {
      ...map(0),
      span: atlas.span,
      ...(maps === 4 && {
        red: { ...map(1), span: atlas.spans.red! },
        blue: { ...map(2), span: atlas.spans.blue! },
      }),
      cut: map(maps - 1),
      pad: 0,
      decoded: atlas.decoded,
    }
    if (!filter) {
      filter = glassFilter(material, gpuCompositing() && !!material.bend, true)
      filter.look(...looked)
    }
    filter.assemble(lens)
    filter.layout(lens, length + 2 * beyond, 2 * atlas.band, (_, index) => {
      const { x, width } = slots[index]!
      return [x + beyond, 0, width, 2 * atlas!.band]
    })
    filter.bend(lens, strength)
    plate.style.opacity = String(Math.min(1, strength))
    if (shown) return
    shown = true
    plate.style.backdropFilter = `blur(var(--glass-blur)) url(#${filter.id}) var(--seal,)`
    track.dataset.refracting = 'true'
  }
  // Where the track lies within the slider (read once it is laid out, never while sliding).
  let at = { left: 0, top: 0, height: 0 }
  const place = () => {
    const { band, beyond } = atlas!
    plate.style.left = `${at.left - beyond}px`
    plate.style.top = `${at.top + at.height / 2 - band}px`
    plate.style.width = `${length + 2 * beyond}px`
    plate.style.height = `${2 * band}px`
  }
  const sync = () => {
    const height = track.offsetHeight,
      radius = Math.min(parseFloat(getComputedStyle(track).borderTopLeftRadius) || 0, height / 2),
      look = theme(),
      space = root.dataset.displayColorSpace
    length = track.offsetWidth
    at = { left: track.offsetLeft, top: track.offsetTop, height }
    const key = `${devicePixelRatio}/${space}/${look}/${height}/${radius}/${options.spacing}/${options.thumb}/${materialKey(material)}`
    let painting = atlases.get(key)
    if (!painting) {
      painting = paintAtlas(height, radius, options, material, look, space)
      atlases.set(key, painting)
      if (atlases.size > keptAtlases) atlases.delete(atlases.keys().next().value!)
    }
    wanted = painting
    plate.style.setProperty('--glass-blur', `${blurOf(material, height) ?? 0}px`)
    looked = [material.tone && themed(material.tone, look), space]
    filter?.look(...looked)
    if (atlas) {
      place()
      lay()
    }
    // Laid once its maps are painted and loaded (Lens.decoded); until then the track is as it is
    // at rest.
    const asked = painting
    void asked.then(async (next) => {
      await next.decoded
      if (!live || wanted !== asked || atlas === next) return
      atlas = next
      place()
      lay()
    })
  }
  handle.slide = (left, right, strength) => {
    latest = { left, right, strength }
    lay()
  }
  const appearanceOf = () => appearanceAttributes.map((name) => root.getAttribute(name)).join('/')
  let seen = appearanceOf()
  const resize = new ResizeObserver(() => sync()),
    appearance = new MutationObserver(() => {
      if (appearanceOf() === seen) return
      seen = appearanceOf()
      atlas = undefined
      quiet()
      sync()
    })
  resize.observe(track, { box: 'border-box' })
  appearance.observe(root, { attributes: true, attributeFilter: appearanceAttributes })
  handle.dispose = () => {
    live = false
    resize.disconnect()
    appearance.disconnect()
    filter?.remove()
    plate.remove()
    delete track.dataset.refracting
  }
  return handle
}
