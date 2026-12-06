import { encodings } from './display.js'
import {
  appearanceAttributes,
  gpuCompositing,
  opaque,
  reducedMotion,
  theme,
} from './environment.js'
import { holder, installGlassFilters, primitive, toneNodes } from './filters.js'
import { lens, mixRest, place, type Lens } from './lens.js'
import {
  angular,
  blurOf,
  luminance,
  outsideShadow,
  rimDrawn,
  themed,
  type Material,
} from './material.js'
import { materialOf, materials, type GlassOptions, type MaterialId } from './materials.js'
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
  dispose(): void
}

/** The material the options name. */
export const materialOfOptions = (options: AttachOptions): Material =>
  'material' in options
    ? typeof options.material === 'string'
      ? materials[options.material]
      : options.material
    : materialOf(options)

type LawRim = Extract<NonNullable<Material['rim']>, { light: number }>
/** A rim's law of angle, turned to `light`, as a table over the map's angle (θ/360). */
const lawTable = (rim: LawRim, light: number) =>
  Array.from({ length: 256 }, (_, level) =>
    Math.min(1, Math.max(0, angular(rim.angular, (360 * level) / 255 - (light - rim.light)))),
  )
    .map((value) => value.toFixed(4))
    .join(' ')

let sequence = 0

/**
 * Makes `element` glass: its backdrop (blurred by its stylesheet, css/glass.css) bent by its lens,
 * given its tone and rim, through a filter of its own named in `--refract`. Samples only the
 * backdrop; the element's own content stays as it is.
 */
export function attachGlass(element: HTMLElement, options: AttachOptions): Glass {
  const dynamic = !!options.dynamic,
    material = materialOfOptions(options),
    rim = material.rim
  let strength = options.strength ?? (dynamic ? 0 : 1),
    bends: { node: SVGElement; span: (lens: Lens) => number }[] = [],
    current: Lens | undefined,
    law: SVGElement | undefined,
    sync = () => {}
  // Before its first map the glass has nothing to bend by.
  const bend = (value: number) => {
    for (const { node, span } of bends)
      node.setAttribute('scale', String(current ? span(current) * value : 0))
  }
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
      if (!law) return
      for (const func of law.children)
        func.setAttribute('tableValues', lawTable(rim as LawRim, degrees))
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
  // smoothing after it). A scrim has no map at all.
  const bending = gpuCompositing() && !!material.bend,
    mapped = !!material.bend || !!rim,
    parted = bending && !!material.dispersion
  /*
   * A glass whose face is scaled shows what lies past its own box, which its own backdrop filter
   * does not see: it is laid on a plate just before it, larger on every side by as much as its face
   * reaches (Lens.pad), its picture cut to the element's shape. The element's own backdrop filter is
   * off while it is glass, so that its background, content and shadow are drawn over the glass as
   * they were. The plate lies in the element's layer just before it: the element is positioned.
   */
  const plated = material.bend?.magnification !== undefined,
    own = element.style.backdropFilter
  let plate: HTMLElement | undefined,
    made = { width: 0, height: 0 },
    corner = 0
  const id = `meniscus-glass-${++sequence}`
  const filter = primitive('filter', {
    id,
    x: '0',
    y: '0',
    filterUnits: 'userSpaceOnUse',
    primitiveUnits: 'userSpaceOnUse',
    'color-interpolation-filters': 'sRGB',
  })
  // The bend and the rim, its pieces merged (they tile the glass; lens.ts), and red's and blue's
  // own bends where the colours part. The blurred backdrop is bent by the one, given its tone, then
  // lit by the rim. A displacement map moves whole pixels: a fine line bent across the bevel steps
  // and breaks up, where Apple's stays a smooth curve. A pixel's smoothing after the bend joins it
  // again.
  const merges = [
    { node: primitive('feMerge', { result: 'bevel' }), map: (lens: Lens) => lens, name: 'bevel' },
    ...(parted
      ? (['red', 'blue'] as const).map((name) => ({
          node: primitive('feMerge', { result: `${name}Bevel` }),
          map: (lens: Lens) => lens[name]!,
          name: `${name}Bevel`,
        }))
      : []),
  ]
  const displace = (map: string, result: string) =>
    primitive('feDisplacementMap', {
      in: 'SourceGraphic',
      in2: map,
      xChannelSelector: 'R',
      yChannelSelector: 'G',
      result,
    })
  const sum = (a: string, b: string, result: string) =>
    primitive('feComposite', { in: a, in2: b, operator: 'arithmetic', k2: '1', k3: '1', result })
  // Where the colours part, the backdrop is bent three times, each by its own map, and red is taken
  // from the one, green from the main and blue from the other (each made whole: the cover below
  // restores what lies outside).
  const channel = (input: string, k: number, result: string) =>
    primitive('feColorMatrix', {
      in: input,
      type: 'matrix',
      values: [0, 1, 2]
        .map((row) => [0, 1, 2, 3, 4].map((column) => +(row === k && column === k)).join(' '))
        .concat('0 0 0 0 1')
        .join(' '),
      result,
    })
  const passes = parted
    ? [
        displace('redBevel', 'redStep'),
        displace('bevel', 'greenStep'),
        displace('blueBevel', 'blueStep'),
        channel('redStep', 0, 'red'),
        channel('greenStep', 1, 'green'),
        channel('blueStep', 2, 'blue'),
        sum('red', 'green', 'redGreen'),
        sum('redGreen', 'blue', 'stepped'),
      ]
    : [displace('bevel', 'stepped')]
  if (bending)
    bends = parted
      ? [
          { node: passes[0]!, span: (lens) => lens.red!.span },
          { node: passes[1]!, span: (lens) => lens.span },
          { node: passes[2]!, span: (lens) => lens.blue!.span },
        ]
      : [{ node: passes[0]!, span: (lens) => lens.span }]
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
  // The tone, worked out in sRGB (display.ts): the backdrop taken from the display's encoding into
  // sRGB's before, and back after.
  const encoding = (input: string, result: string) => {
    const node = primitive('feComponentTransfer', { in: input, result })
    for (const name of ['feFuncR', 'feFuncG', 'feFuncB'])
      node.append(primitive(name, { type: 'identity' }))
    return node
  }
  const intoSRGB = encoding('bent', 'srgb'),
    outOfSRGB = encoding('lit', 'shown')
  const colour = toneNodes('srgb', '')
  /*
   * The rim. A table's (dock.ts): out = (1 − mix)·toned + added, on red, green and blue alike, the
   * map's blue as the share kept (halved, so that a little more than all is kept where the mix is
   * less than none) and its alpha as a grey (128 the neutral). An `add` or `lift` rim's strength
   * f(θ)·r(d): the map's blue (the normal's angle) through the law as a table, times its alpha
   * (128 + 127·r). `add` adds k levels of it (held between as 0.5 + strength / 2, so that a line
   * darker than nothing survives); `lift` adds a of it times 1 − Y of the toned colour, two
   * primitives more.
   */
  const grey = (source: number, result: string) =>
    primitive('feColorMatrix', {
      in: 'bevel',
      type: 'matrix',
      values: [0, 1, 2]
        .map(() => [0, 1, 2, 3, 4].map((column) => +(column === source)).join(' '))
        .concat('0 0 0 0 1')
        .join(' '),
      result,
    })
  const lawStrength = (k1: number, k2: number, k4: number) => {
    law = primitive('feComponentTransfer', { in: 'rimAngle', result: 'rimLaw' })
    const table = lawTable(rim as LawRim, (rim as LawRim).light)
    for (const name of ['feFuncR', 'feFuncG', 'feFuncB'])
      law.append(primitive(name, { type: 'table', tableValues: table }))
    return [
      grey(2, 'rimAngle'),
      law,
      grey(3, 'rimDepth'),
      primitive('feComposite', {
        in: 'rimLaw',
        in2: 'rimDepth',
        operator: 'arithmetic',
        k1: String(k1),
        k2: String(k2),
        k4: String(k4),
        result: 'rimStrength',
      }),
    ]
  }
  const lit = !rim
    ? []
    : rim.mode === 'table'
      ? [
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
        ]
      : rim.mode === 'add'
        ? [
            ...lawStrength(255 / 254, -64 / 127, 0.5),
            primitive('feComposite', {
              in: 'rimStrength',
              in2: 'toned',
              operator: 'arithmetic',
              k2: String((2 * rim.amount) / 255),
              k3: '1',
              k4: String(-rim.amount / 255),
              result: 'added',
            }),
          ]
        : [
            ...lawStrength(255 / 127, -128 / 127, 0),
            primitive('feColorMatrix', {
              in: 'toned',
              type: 'matrix',
              values: [0, 1, 2]
                .map(() => `${luminance.map((weight) => -weight).join(' ')} 0 1`)
                .concat('0 0 0 0 1')
                .join(' '),
              result: 'headroom',
            }),
            primitive('feComposite', {
              in: 'rimStrength',
              in2: 'headroom',
              operator: 'arithmetic',
              k1: String(rim.amount),
              result: 'lifted',
            }),
            sum('lifted', 'toned', 'added'),
          ]
  filter.append(
    ...(mapped ? merges.map((merge) => merge.node) : []),
    ...(bending ? [...passes, smooth] : []),
    whole,
    intoSRGB,
    ...colour.nodes,
    ...lit,
    // What nothing lies behind stays clear; what anything lies behind is whole (the backdrop's
    // own edge is half covered where the glass's lies between device pixels).
    cover,
    primitive('feComposite', {
      in: rim ? 'added' : 'toned',
      in2: 'cover',
      operator: 'in',
      result: 'lit',
    }),
    outOfSRGB,
  )
  const svg = holder(filter)
  let size = '',
    unfollow: (() => void) | undefined,
    shown = false,
    first = options.made
  const images: SVGElement[][] = merges.map(() => [])
  // Gives the filter the pieces of a new lens.
  const assemble = (next: Lens) =>
    merges.forEach(({ node, map, name }, k) => {
      for (const image of images[k]!) image.remove()
      images[k] = map(next).pieces.map((piece, index) =>
        primitive('feImage', {
          href: piece.href,
          preserveAspectRatio: 'none',
          result: `${name}-${index}`,
        }),
      )
      node.before(...images[k]!)
      node.replaceChildren(
        ...images[k]!.map((_, index) => primitive('feMergeNode', { in: `${name}-${index}` })),
      )
    })
  // Lays the current pieces over a glass `w` by `h`; a plate's whole map, made for `made`, with
  // its shape's part on the shape and its margin around it.
  const layout = (w: number, h: number) => {
    const pad = current!.pad,
      across = w / made.width,
      down = h / made.height
    filter.setAttribute('width', String(w + 2 * pad))
    filter.setAttribute('height', String(h + 2 * pad))
    merges.forEach(({ map }, k) =>
      map(current!).pieces.forEach((piece, index) => {
        const [x, width] = plated
            ? [pad * (1 - across), (made.width + 2 * pad) * across]
            : place(piece.x, w),
          [y, height] = plated
            ? [pad * (1 - down), (made.height + 2 * pad) * down]
            : place(piece.y, h)
        for (const [key, value] of Object.entries({ x, y, width, height }))
          images[k]![index]!.setAttribute(key, String(value))
      }),
    )
  }
  // The plate under the element wherever it is drawn, its transform included, and the maps laid
  // over it. Inline styles move a held control each frame: a change to them moves it at once.
  const underlay = () => {
    if (!plate || !current) return
    const box = element.getBoundingClientRect(),
      at = plate.getBoundingClientRect(),
      pad = current.pad
    const left = parseFloat(plate.style.left) + box.left - pad - at.left,
      top = parseFloat(plate.style.top) + box.top - pad - at.top,
      round = `${corner * (box.width / element.offsetWidth)}px / ${corner * (box.height / element.offsetHeight)}px`
    plate.style.left = `${left}px`
    plate.style.top = `${top}px`
    plate.style.width = `${box.width + 2 * pad}px`
    plate.style.height = `${box.height + 2 * pad}px`
    plate.style.clipPath = `inset(${pad}px round ${round})`
    layout(box.width, box.height)
  }
  const moves = new MutationObserver(underlay)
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
    plate.style.backdropFilter = 'none'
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
        assemble(fresh)
      }
      if (plated && !plate) {
        plate = document.createElement('div')
        plate.dataset.glassPlate = ''
        plate.setAttribute('aria-hidden', 'true')
        plate.style.cssText = `position:absolute;left:0;top:0;margin:0;box-sizing:border-box;pointer-events:none;backdrop-filter:none;z-index:${style.zIndex}`
        element.before(plate)
        moves.observe(element, { attributes: true, attributeFilter: ['style', 'class'] })
      }
    }
    corner = r
    if (next !== size) {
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
      for (const node of [element, plate]) node?.style.setProperty('--glass-blur', `${blur}px`)
    // What is drawn outside the shape (css/glass.css).
    if (material.outside)
      element.style.setProperty('--glass-outside', outsideShadow(themed(material.outside, look)))
    size = next
    colour.set(material.tone && themed(material.tone, look))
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
      if (plate) {
        element.style.backdropFilter = 'none'
        plate.style.backdropFilter = `blur(var(--glass-blur)) url(#${id}) var(--seal,)`
      }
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
    moves.disconnect()
    svg.remove()
    bends = []
    quiet()
    plate?.remove()
    element.style.removeProperty('--glass-outside')
  }
  return glass
}
