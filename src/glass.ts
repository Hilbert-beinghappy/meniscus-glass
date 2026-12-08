import { glassFilter, type GlassFilter } from './chain.js'
import {
  appearanceAttributes,
  gpuCompositing,
  opaque,
  reducedMotion,
  theme,
} from './environment.js'
import { installGlassFilters } from './filters.js'
import { lens, place, type Lens } from './lens.js'
import {
  blurOf,
  outsideShadow,
  rimDrawn,
  themed,
  type Material,
  type Themed,
  type Tone,
} from './material.js'
import { materialOf, materials, type GlassOptions, type MaterialId } from './materials.js'
import { createPlate } from './plate.js'
import { followPointer } from './rim-light.js'
import { sampleSpring, springs } from './spring.js'

/**
 * A material by name (materials.ts) or as data (material.ts), or the original options; and how the
 * glass behaves.
 */
export type AttachOptions = (GlassOptions | { material: MaterialId | Material }) & {
  /**
   * A control that turns to glass as it is pressed (`setStrength` above 0) and back to its quiet
   * self as it settles; its maps are made once, for the size it is first caught at (or `made`),
   * and stretch with it as it moves.
   */
  dynamic?: boolean
  /** The size a dynamic glass's maps are made for. */
  made?: { width: number; height: number; radius: number }
  /**
   * Inside anything that filters its backdrop (a dialog's or a toolbar's glass), a backdrop filter
   * would see nothing behind it: the element is drawn on that glass instead, with no filter of its
   * own, and marked `data-on-glass` for its stylesheet to give it a quiet fill.
   */
  drawnOnGlass?: boolean
  /** The strength it starts at: 1 at rest, 0 for a dynamic glass until pressed. */
  strength?: number
}

export interface Glass {
  /** How strongly it bends, 0–1 (a dynamic glass is quiet at 0); also `--glass-pressure`. */
  setStrength(value: number): void
  /**
   * Turns an `add` or `lift` rim's light to `degrees` (on screen: 0 right, 90 down), as a device's
   * tilt or the pointer moves it; the law keeps its shape, and nothing is painted again.
   */
  setLight(degrees: number): void
  /**
   * Fills its face with `tone` in place of its material's, its rim not drawn (a Control Center
   * button switched on); without one, as its material again. Its maps and its bend stay as they
   * are: it does not bend in again.
   */
  fill(tone?: Themed<Tone>): void
  dispose(): void
}

/** The material the options name. */
export const materialOfOptions = (options: AttachOptions): Material =>
  'material' in options
    ? typeof options.material === 'string'
      ? materials[options.material]
      : options.material
    : materialOf(options)

/**
 * Makes `element` glass: its backdrop (blurred by its stylesheet, css/glass.css) bent by its lens,
 * given its tone and rim, through a filter of its own named in `--refract`. Samples only the
 * backdrop; the element's own content stays as it is.
 */
export function attachGlass(element: HTMLElement, options: AttachOptions): Glass {
  const dynamic = !!options.dynamic,
    material = materialOfOptions(options)
  let strength = options.strength ?? (dynamic ? 0 : 1),
    current: Lens | undefined,
    chain: GlassFilter | undefined,
    filled: Themed<Tone> | undefined,
    sync = () => {}
  const bend = (value: number) => chain?.bend(current, value)
  const glass: Glass = {
    setStrength(value) {
      const rising = !strength !== !value
      strength = Math.max(0, value)
      bend(strength)
      element.style.setProperty('--glass-pressure', String(Math.min(1, strength)))
      // A control turns to glass as it is pressed and back to its quiet self as it settles.
      if (dynamic && rising) sync()
    },
    setLight(degrees) {
      chain?.setLight(degrees)
    },
    fill(tone) {
      filled = tone
      sync()
    },
    dispose() {},
  }
  if (!CSS.supports('backdrop-filter', 'url(#glass)')) return glass
  if (options.drawnOnGlass) {
    let on = false
    for (let node = element.parentElement; node && !on; node = node.parentElement)
      on = getComputedStyle(node).backdropFilter !== 'none'
    if (on) {
      element.dataset.onGlass = ''
      return glass
    }
  }
  installGlassFilters()
  const root = document.documentElement
  // Without GPU compositing every frame of a bend is drawn on the CPU: the glass keeps its blur,
  // its colour and its rim, and does not bend (its chain without the displacement and the
  // smoothing after it).
  const bending = gpuCompositing() && !!material.bend
  /*
   * A glass whose face is scaled shows what lies past its own box, which its own backdrop filter
   * does not see: it is laid on a plate just before it, larger on every side by as much as its face
   * reaches (Lens.pad), its picture cut to the element's shape. The element's own backdrop filter is
   * off while it is glass, so that its background, content and shadow are drawn over the glass as
   * they were. The plate lies in the element's layer just before it (plate.ts): the element is
   * positioned.
   */
  const plated = material.bend?.magnification !== undefined,
    own = element.style.backdropFilter
  let plate: ReturnType<typeof createPlate> | undefined,
    made = { width: 0, height: 0 },
    corner = 0
  const filter = (chain = glassFilter(material, bending))
  let size = '',
    unfollow: (() => void) | undefined,
    shown = false,
    first = options.made
  // Lays the current pieces over a glass `w` by `h`; a plate's whole map, made for `made`, with
  // its shape's part on the shape and its margin around it.
  const layout = (w: number, h: number) => {
    const pad = current!.pad,
      across = w / made.width,
      down = h / made.height
    filter.layout(current!, w + 2 * pad, h + 2 * pad, (piece) => {
      const [x, width] = plated
          ? [pad * (1 - across), (made.width + 2 * pad) * across]
          : place(piece.x, w),
        [y, height] = plated
          ? [pad * (1 - down), (made.height + 2 * pad) * down]
          : place(piece.y, h)
      return [x, y, width, height]
    })
  }
  // The plate under the element wherever it is drawn, its transform included, and the maps laid
  // over it, each written only as it changes. Read after the page is laid out, never from within a
  // script that has just moved it.
  let laid: { lens: Lens; box: string } | undefined
  const underlay = () => {
    if (!plate || !current) return
    // Within the element, its own size: the element's transform carries the plate.
    const box = plate.inside
        ? { width: element.offsetWidth, height: element.offsetHeight }
        : element.getBoundingClientRect(),
      pad = current.pad,
      round = `${corner * (box.width / element.offsetWidth)}px / ${corner * (box.height / element.offsetHeight)}px`
    plate.place(-pad, -pad, box.width + 2 * pad, box.height + 2 * pad)
    const next = `${box.width}/${box.height}/inset(${pad}px round ${round})`
    if (laid?.lens === current && laid.box === next) return
    laid = { lens: current, box: next }
    plate.plate.style.clipPath = `inset(${pad}px round ${round})`
    layout(box.width, box.height)
  }
  /*
   * Inline styles and classes move a held control each frame; its pressure and what the glass
   * writes on it (its custom properties, its backdrop filter, its anchor) do not. A change that can
   * move it is read once this frame is laid out (a ResizeObserver reports a box as it begins to
   * observe it), before it is painted.
   */
  const placing = () =>
    [...element.style]
      .filter(
        (name) => !name.startsWith('--') && name !== 'backdrop-filter' && name !== 'anchor-name',
      )
      .map((name) => `${name}:${element.style.getPropertyValue(name)}`)
      .concat(element.className)
      .join(';')
  let placed = placing()
  // The element's own size is read first (resize, below, made before `after`): reports come in the
  // order their observers were made, and what one writes, the next would have to lay out again.
  const resize = new ResizeObserver(() => sync()),
    after = new ResizeObserver(() => {
      after.disconnect()
      underlay()
    }),
    moves = new MutationObserver(() => {
      if (placing() === placed) return
      placed = placing()
      after.observe(plate!.plate)
    })
  // A pane appears by bending in, as Apple's glass materialises: its bend rises on the emerging
  // spring from nothing to its full strength, rather than being there at once.
  let rising = 0
  const materialise = () => {
    if (reducedMotion()) return
    const samples = sampleSpring(springs.emerge),
      start = performance.now()
    const step = (now: number) => {
      // A frame's time is when it began, which can be just before the spring started.
      const index = Math.min(
        samples.length - 1,
        Math.max(0, Math.round(((now - start) * 60) / 1000)),
      )
      bend(strength * Math.min(1, Math.max(0, samples[index]!.value)))
      rising = index < samples.length - 1 ? requestAnimationFrame(step) : 0
    }
    bend(0)
    rising = requestAnimationFrame(step)
  }
  const quiet = () => {
    element.style.removeProperty('--refract')
    element.style.removeProperty('--glass-blur')
    delete element.dataset.refracting
    if (!plate) return
    plate.plate.style.backdropFilter = 'none'
    element.style.backdropFilter = own
  }
  let live = true
  sync = () => {
    // Without transparency nothing bends; a control at rest is quiet, as in Apple's glass.
    if (opaque() || (dynamic && !strength)) return quiet()
    const w = element.offsetWidth,
      h = element.offsetHeight
    if (!w || !h) return
    // A pane growing out of a button has a far larger corner mid-flight; its maps take the
    // corner it grows into, so it bends from its first frame and nothing changes once it lands.
    const landing = element
      .getAnimations()
      .map((animation) =>
        animation.effect instanceof KeyframeEffect
          ? animation.effect.getKeyframes().at(-1)
          : undefined,
      )
      .find((frame) => frame && 'borderRadius' in frame)?.borderRadius
    const style = getComputedStyle(element)
    const r = Math.min(parseFloat(String(landing ?? style.borderTopLeftRadius)) || 0, w / 2, h / 2)
    const next = `${w}/${h}/${r}`
    const space = root.dataset.displayColorSpace,
      look = theme()
    // A held control stretches as it is pressed and dragged: the maps it was first given
    // stretch with it, and none are made while it moves. Made again for another theme, they
    // are made for that first size too, whatever size the control is caught at then.
    if (next !== size && !(dynamic && size)) {
      if (!shown && !dynamic && bending) materialise()
      shown = true
      if (dynamic) first ??= { width: w, height: h, radius: r }
      made = first ?? { width: w, height: h }
      const fresh = first
        ? lens(first.width, first.height, first.radius, material, look, space)
        : lens(w, h, r, material, look, space)
      if (fresh !== current) {
        current = fresh
        filter.assemble(fresh)
      }
      if (plated && !plate) {
        plate = createPlate(element, underlay)
        moves.observe(element, { attributes: true, attributeFilter: ['style', 'class'] })
      }
    }
    corner = r
    if (next !== size) {
      // Laid here, once this frame is laid out: the plate's own report, if one is due, is not.
      after.disconnect()
      if (plate) underlay()
      else layout(w, h)
    }
    // Light catches a rim (one the glass has: not a huge pane's) where the pointer is near.
    const follow = !!material.pointerLight && rimDrawn(material, w, h)
    if (follow && !unfollow) unfollow = followPointer(element)
    if (!follow && unfollow) {
      unfollow()
      unfollow = undefined
    }
    const blur = blurOf(material, Math.min(w, h))
    if (blur !== undefined)
      for (const node of [element, plate?.plate])
        node?.style.setProperty('--glass-blur', `${blur}px`)
    // What is drawn outside the shape (css/glass.css).
    if (material.outside)
      element.style.setProperty('--glass-outside', outsideShadow(themed(material.outside, look)))
    size = next
    const tone = filled ?? material.tone
    filter.look(tone && themed(tone, look), space)
    filter.showRim(!filled)
    // Laid once its map has loaded (Lens.decoded); until then the glass keeps the colour alone.
    const laying = current!
    void laying.decoded.then(() => {
      if (current !== laying || !live) return
      if (opaque() || (dynamic && !strength)) return
      element.style.setProperty('--refract', `url(#${filter.id})`)
      element.dataset.refracting = 'true'
      if (plate) {
        element.style.backdropFilter = 'none'
        plate.plate.style.backdropFilter = `blur(var(--glass-blur)) url(#${filter.id}) var(--seal,)`
      }
      // While it bends in, the rising spring alone sets its strength.
      if (!rising) bend(strength)
    })
  }
  // Transparency, the theme and the system's slider change the glass; a page writing the same
  // value again changes nothing.
  const appearanceOf = () => appearanceAttributes.map((name) => root.getAttribute(name)).join('/')
  let shownAs = appearanceOf()
  const appearance = new MutationObserver(() => {
    if (appearanceOf() === shownAs) return
    shownAs = appearanceOf()
    size = ''
    sync()
  })
  // The border box: a drop entering adds padding around the same content, and its map must follow.
  resize.observe(element, { box: 'border-box' })
  appearance.observe(root, { attributes: true, attributeFilter: appearanceAttributes })
  sync()
  glass.dispose = () => {
    live = false
    cancelAnimationFrame(rising)
    unfollow?.()
    resize.disconnect()
    appearance.disconnect()
    moves.disconnect()
    after.disconnect()
    filter.remove()
    quiet()
    plate?.remove()
    element.style.removeProperty('--glass-outside')
  }
  return glass
}
