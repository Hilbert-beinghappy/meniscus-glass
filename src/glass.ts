import { encodings } from './display.js'
import {
  appearanceAttributes,
  gpuCompositing,
  opaque,
  reducedMotion,
  theme,
} from './environment.js'
import { holder, installGlassFilters, primitive, toneNodes } from './filters.js'
import {
  lens,
  mixRest,
  paneBlur,
  place,
  rimmed,
  toned,
  type GlassOptions,
  type Lens,
} from './lens.js'
import { followPointer } from './rim-light.js'
import { sampleSpring, springs } from './spring.js'

export interface AttachOptions extends GlassOptions {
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
  dispose(): void
}

let sequence = 0

/**
 * Makes `element` glass: its backdrop (blurred by its stylesheet, css/glass.css) bent by its lens,
 * given the Dock's colour and rim, through a filter of its own named in `--refract`. Samples only
 * the backdrop; the element's own content stays as it is.
 */
export function attachGlass(element: HTMLElement, options: AttachOptions): Glass {
  const dynamic = !!options.dynamic
  let strength = options.strength ?? (dynamic ? 0 : 1),
    bends: { bevel: SVGElement; span: number } | undefined,
    sync = () => {}
  const bend = (value: number) => bends?.bevel.setAttribute('scale', String(bends.span * value))
  const glass: Glass = {
    setStrength(value) {
      const rising = !strength !== !value
      strength = Math.max(0, value)
      bend(strength)
      element.style.setProperty('--glass-pressure', String(Math.min(1, strength)))
      // A control turns to glass as it is pressed and back to its quiet self as it settles.
      if (dynamic && rising) sync()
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
  // its colour and its rim, and does not bend (the chain below without its displacement and the
  // smoothing after it).
  const bending = gpuCompositing()
  const id = `meniscus-glass-${++sequence}`
  const filter = primitive('filter', {
    id,
    x: '0',
    y: '0',
    filterUnits: 'userSpaceOnUse',
    primitiveUnits: 'userSpaceOnUse',
    'color-interpolation-filters': 'sRGB',
  })
  // The bend and the rim, its pieces merged (they tile the glass; lens.ts). The blurred backdrop
  // is bent by the one, given the Dock's colour (a pane's own: a held control stays clear), then
  // mixed toward black and lifted by the rim (the map's blue and alpha). A displacement map moves
  // whole pixels: a fine line bent across the bevel steps and breaks up, where Apple's stays a
  // smooth curve. A pixel's smoothing after the bend joins it again.
  const merge = primitive('feMerge', { result: 'bevel' })
  const bevelBend = primitive('feDisplacementMap', {
    in: 'SourceGraphic',
    in2: 'bevel',
    xChannelSelector: 'R',
    yChannelSelector: 'G',
    result: 'stepped',
  })
  // The half pixel of blur reaches past the glass's edge, where the filter has nothing: the
  // outermost pixels made whole again keep the colour of what lies within.
  const smooth = primitive('feGaussianBlur', {
    in: 'stepped',
    stdDeviation: '0.5',
    result: 'soft',
  })
  const cover = primitive('feComponentTransfer', { in: 'SourceGraphic', result: 'cover' })
  cover.append(primitive('feFuncA', { type: 'discrete', tableValues: '0 1 1 1 1 1 1 1' }))
  const whole = primitive('feColorMatrix', {
    in: bending ? 'soft' : 'SourceGraphic',
    type: 'matrix',
    values: '1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0 1',
    result: 'bent',
  })
  const docked = toned(options)
  // The Dock's colour (a held control stays clear), worked out in sRGB (display.ts): the backdrop
  // taken from the display's encoding into sRGB's before, and back after.
  const encoding = (input: string, result: string) => {
    const node = primitive('feComponentTransfer', { in: input, result })
    for (const name of ['feFuncR', 'feFuncG', 'feFuncB'])
      node.append(primitive(name, { type: 'identity' }))
    return node
  }
  const intoSRGB = encoding('bent', 'srgb'),
    outOfSRGB = encoding('lit', 'shown')
  const colour = toneNodes('srgb', '')
  filter.append(
    merge,
    ...(bending ? [bevelBend, smooth] : []),
    whole,
    intoSRGB,
    ...colour.nodes,
    // The rim (dock.ts), out = (1 − mix)·toned + added, on red, green and blue alike: the map's
    // blue as the share kept (halved, so that a little more than all is kept where the mix is
    // less than none), and its alpha as a grey (128 the neutral).
    primitive('feColorMatrix', {
      in: 'bevel',
      type: 'matrix',
      values: [0, 1, 2]
        .map(() => `0 0 -0.5 0 ${(1 + mixRest) / 2}`)
        .concat('0 0 0 0 1')
        .join(' '),
      result: 'kept',
    }),
    primitive('feComposite', {
      in: 'toned',
      in2: 'kept',
      operator: 'arithmetic',
      k1: '2',
      result: 'mixed',
    }),
    primitive('feColorMatrix', {
      in: 'bevel',
      type: 'matrix',
      values: '0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 1',
      result: 'rimGrey',
    }),
    primitive('feComposite', {
      in: 'rimGrey',
      in2: 'mixed',
      operator: 'arithmetic',
      k2: '1',
      k3: '1',
      k4: String(-128 / 255),
      result: 'added',
    }),
    // What nothing lies behind stays clear; what anything lies behind is whole (the backdrop's
    // own edge is half covered where the glass's lies between device pixels).
    cover,
    primitive('feComposite', { in: 'added', in2: 'cover', operator: 'in', result: 'lit' }),
    outOfSRGB,
  )
  const svg = holder(filter)
  bends = { bevel: bevelBend, span: 0 }
  let size = '',
    unfollow: (() => void) | undefined,
    shown = false,
    first = options.made,
    current: Lens | undefined,
    images: SVGElement[] = []
  // Gives the filter the pieces of a new lens.
  const assemble = (next: Lens) => {
    for (const image of images) image.remove()
    images = next.pieces.map((piece, index) =>
      primitive('feImage', {
        href: piece.href,
        preserveAspectRatio: 'none',
        result: `bevel-${index}`,
      }),
    )
    merge.before(...images)
    merge.replaceChildren(
      ...images.map((_, index) => primitive('feMergeNode', { in: `bevel-${index}` })),
    )
  }
  // Lays the current pieces over a glass `w` by `h`.
  const layout = (w: number, h: number) => {
    filter.setAttribute('width', String(w))
    filter.setAttribute('height', String(h))
    current!.pieces.forEach((piece, index) => {
      const [x, width] = place(piece.x, w),
        [y, height] = place(piece.y, h)
      for (const [key, value] of Object.entries({ x, y, width, height }))
        images[index]!.setAttribute(key, String(value))
    })
  }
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
    const space = root.dataset.displayColorSpace
    // A held control stretches as it is pressed and dragged: the maps it was first given
    // stretch with it, and none are made while it moves. Made again for another theme, they
    // are made for that first size too, whatever size the control is caught at then.
    if (next !== size && !(dynamic && size)) {
      if (!shown && !dynamic && bending) materialise()
      shown = true
      if (dynamic) first ??= { width: w, height: h, radius: r }
      const fresh = first
        ? lens(first.width, first.height, first.radius, options, theme(), space)
        : lens(w, h, r, options, theme(), space)
      if (fresh !== current) {
        current = fresh
        assemble(fresh)
        bends!.span = fresh.span
      }
    }
    if (next !== size) layout(w, h)
    // Light catches a rim (one the glass has: not a huge pane's) where the pointer is near.
    const rim = rimmed(options, w, h)
    if (rim && !unfollow) unfollow = followPointer(element)
    if (!rim && unfollow) {
      unfollow()
      unfollow = undefined
    }
    if (options.sized) element.style.setProperty('--glass-blur', `${paneBlur(Math.min(w, h))}px`)
    size = next
    colour.set(docked)
    // On an sRGB display the encodings are not in the chain at all.
    const tables = encodings(space)
    for (const [node, values] of [
      [intoSRGB, tables?.toSRGB],
      [outOfSRGB, tables?.fromSRGB],
    ] as const) {
      for (const func of node.children) {
        func.setAttribute('type', 'table')
        if (values) func.setAttribute('tableValues', values)
      }
      if (!values) node.remove()
    }
    if (tables) {
      whole.after(intoSRGB)
      filter.append(outOfSRGB)
    }
    colour.input(tables ? 'srgb' : 'bent')
    // Laid once its map has loaded (Lens.decoded); until then the glass keeps the colour alone.
    const laying = current!
    void laying.decoded.then(() => {
      if (current !== laying || !live) return
      if (opaque() || (dynamic && !strength)) return
      element.style.setProperty('--refract', `url(#${id})`)
      element.dataset.refracting = 'true'
      // While it bends in, the rising spring alone sets its strength.
      if (!rising) bend(strength)
    })
  }
  // Transparency, the theme and the system's slider change the glass; a page writing the same
  // value again changes nothing.
  const appearanceOf = () => appearanceAttributes.map((name) => root.getAttribute(name)).join('/')
  let shownAs = appearanceOf()
  const resize = new ResizeObserver(sync),
    appearance = new MutationObserver(() => {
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
    svg.remove()
    bends = undefined
    quiet()
  }
  return glass
}
