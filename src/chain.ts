import { encodings } from './display.js'
import { holder, primitive, toneNodes } from './filters.js'
import { mixRest, type Lens, type LensMap } from './lens.js'
import { angular, luminance, type Material, type Tone } from './material.js'

type LawRim = Extract<NonNullable<Material['rim']>, { light: number }>
/** A rim's law of angle, turned to `light`, as a table over the map's angle (θ/360). */
const lawTable = (rim: LawRim, light: number) =>
  Array.from({ length: 256 }, (_, level) =>
    Math.min(1, Math.max(0, angular(rim.angular, (360 * level) / 255 - (light - rim.light)))),
  )
    .map((value) => value.toFixed(4))
    .join(' ')

// A rim of light's gain by what the tone gives a channel (Rim.glow), at every level: as a share
// of the most a channel gains, which `glowMost` is (`glowLevels` times it, in levels). A plain
// number is the earlier law, glow·g·C·(255 − C)/255, most at the middle.
type Glow = NonNullable<Extract<NonNullable<Material['rim']>, { mode: 'table' }>['glow']>
const glowGain = (glow: Glow, level: number) =>
  typeof glow === 'number'
    ? (level * (255 - level)) / 255
    : Math.max(0, Math.min(1 + level / glow.rise, (255 - level) / glow.room))
const glowLevels = (glow: Glow) => (typeof glow === 'number' ? glow : glow.levels)
const glowMost = (glow: Glow) =>
  Math.max(...Array.from({ length: 256 }, (_, level) => glowGain(glow, level)))
const glowTable = (glow: Glow) => {
  const most = glowMost(glow)
  return Array.from({ length: 256 }, (_, level) =>
    most > 0 ? +(glowGain(glow, level) / most).toFixed(4) : 0,
  )
}

let sequence = 0

/**
 * A glass's filter, as its material asks (design.md §1), in a hidden svg of its own: its map's
 * pieces merged; the blurred backdrop bent by them (where it bends), smoothed, toned in sRGB and
 * lit by the rim; kept where anything lies behind; and, `shaped`, cut to a group's shapes by its
 * coverage (Lens.cut: group.ts).
 */
export function glassFilter(material: Material, bending: boolean, shaped = false) {
  const rim = material.rim,
    mapped = !!material.bend || !!rim,
    parted = bending && !!material.dispersion
  let bends: { node: SVGElement; span: (lens: Lens) => number }[] = [],
    law: SVGElement | undefined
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
  // A group's coverage, its pieces merged as the maps' are.
  const cut = shaped
      ? {
          node: primitive('feMerge', { result: 'shape' }),
          map: (lens: Lens) => lens.cut!,
          name: 'shape',
        }
      : undefined,
    pieced = cut ? [...merges, cut] : merges
  /*
   * The backdrop bent by `map` as strongly as `span` gives (bend), only within the band where its
   * lens bends anything (Lens.band): a strip along each side, the top's and the bottom's the whole
   * way across and the sides' the whole way down, over the face within as it is (`face`). The face
   * bends nothing, and bending it all the same doubles what a large pane costs a frame without GPU
   * compositing (design.md §2). Laid with the glass (layout). Where two overlap they hold the same
   * picture (the face reaches a point into the band, where nothing bends yet), so that no rounding
   * of their edges leaves a gap, and a backdrop that is partly clear is not laid over itself bent.
   */
  /*
   * A backdrop kept partly sharp (Material.sharp): blurred here and laid with its share of the
   * backdrop as it is, both as covered as they are (a backdrop partly clear keeps the shares it
   * is given; where the blur thins past the glass's edge `whole` below makes the colour whole).
   * The bend and the tone then read that.
   */
  const mixed = material.sharp !== undefined && typeof material.blur === 'number',
    source = mixed ? 'backdrop' : 'SourceGraphic'
  const soften = mixed
    ? [
        primitive('feGaussianBlur', {
          in: 'SourceGraphic',
          stdDeviation: String(material.blur),
          result: 'blurred',
        }),
        primitive('feComposite', {
          in: 'blurred',
          in2: 'SourceGraphic',
          operator: 'arithmetic',
          k2: String(1 - material.sharp!),
          k3: String(material.sharp),
          result: 'backdrop',
        }),
      ]
    : []
  const face = primitive('feOffset', { in: source, result: 'face' }),
    strips: SVGElement[][] = []
  const displace = (map: string, result: string, span: (lens: Lens) => number) => {
    const sides = [0, 1, 2, 3].map((side) =>
      primitive('feDisplacementMap', {
        in: source,
        in2: map,
        xChannelSelector: 'R',
        yChannelSelector: 'G',
        result: `${result}-${side}`,
        // Its strength written before where it lies, so that its filter reads alike whichever
        // comes first (bend, layout).
        scale: '0',
      }),
    )
    strips.push(sides)
    bends.push(...sides.map((node) => ({ node, span })))
    const merged = primitive('feMerge', { result })
    merged.append(
      ...['face', ...sides.map((_, side) => `${result}-${side}`)].map((input) =>
        primitive('feMergeNode', { in: input }),
      ),
    )
    return [...sides, merged]
  }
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
  const passes = !bending
    ? []
    : parted
      ? [
          ...displace('redBevel', 'redStep', (lens) => lens.red!.span),
          ...displace('bevel', 'greenStep', (lens) => lens.span),
          ...displace('blueBevel', 'blueStep', (lens) => lens.blue!.span),
          channel('redStep', 0, 'red'),
          channel('greenStep', 1, 'green'),
          channel('blueStep', 2, 'blue'),
          sum('red', 'green', 'redGreen'),
          sum('redGreen', 'blue', 'stepped'),
        ]
      : displace('bevel', 'stepped', (lens) => lens.span)
  if (bending) passes.unshift(face)
  // A device pixel of blur (half a point at most: on a 3x screen a third of one, where half a
  // point smears what native's lens shows sharp). It reaches past the glass's edge, where the
  // filter has nothing: the outermost pixels made whole again keep the colour of what lies within.
  const smoothing = () => String(Math.min(0.5, 1 / devicePixelRatio))
  const smooth = primitive('feGaussianBlur', {
    in: 'stepped',
    stdDeviation: smoothing(),
    result: 'soft',
  })
  const cover = primitive('feComponentTransfer', { in: source, result: 'cover' })
  cover.append(primitive('feFuncA', { type: 'discrete', tableValues: '0 1 1 1 1 1 1 1' }))
  const whole = primitive('feColorMatrix', {
    in: bending ? 'soft' : source,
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
   * The rim. A table's (dock.ts): out = (1 − mix)·toned + added, on red, green and blue alike (the
   * added levels weighed per channel where the rim is lit in a colour), the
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
          ...(rim.glow !== undefined
            ? [
                // A rim of light: the map's blue its strength g above its rest, and the light
                // g·gain(toned), each step whole (alpha 1), weighed by the most a channel gains
                // and added with the levels below in one step.
                primitive('feColorMatrix', {
                  in: 'bevel',
                  type: 'matrix',
                  values: [0, 1, 2]
                    .map(() => `0 0 ${1 / (1 - mixRest)} 0 ${-mixRest / (1 - mixRest)}`)
                    .concat('0 0 0 0 1')
                    .join(' '),
                  result: 'kept',
                }),
                // The tone's result made opaque first (over black), whatever alpha a tone leaves it.
                primitive('feFlood', { 'flood-color': '#000', result: 'black' }),
                primitive('feComposite', {
                  in: 'toned',
                  in2: 'black',
                  operator: 'over',
                  result: 'solid',
                }),
                // What a channel at C gains at full strength, as a share of the most it can.
                (() => {
                  const room = primitive('feComponentTransfer', { in: 'solid', result: 'room' })
                  for (const channel of ['R', 'G', 'B'])
                    room.append(
                      primitive(`feFunc${channel}`, {
                        type: 'table',
                        tableValues: glowTable(rim.glow).join(' '),
                      }),
                    )
                  return room
                })(),
                primitive('feComposite', {
                  in: 'kept',
                  in2: 'room',
                  operator: 'arithmetic',
                  k1: '1',
                  result: 'glow',
                }),
              ]
            : [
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
              ]),
          // The added levels, weighed per channel where the rim is lit in a colour (its 128
          // neutral kept at 128).
          primitive('feColorMatrix', {
            in: 'bevel',
            type: 'matrix',
            values: (rim.colour ?? [1, 1, 1])
              .map((weight) => `0 0 0 ${weight} ${((1 - weight) * 128) / 255}`)
              .concat('0 0 0 0 1')
              .join(' '),
            result: 'rimGrey',
          }),
          ...(rim.glow === undefined
            ? [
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
            : [
                // Half of the tone's and of the levels to add, which nothing cuts off; then twice
                // that, the light and the 128 taken away at once: cut off at black and white once.
                primitive('feComposite', {
                  in: 'rimGrey',
                  in2: 'solid',
                  operator: 'arithmetic',
                  k2: '0.5',
                  k3: '0.5',
                  result: 'shaded',
                }),
                primitive('feComposite', {
                  in: 'shaded',
                  in2: 'glow',
                  operator: 'arithmetic',
                  k2: '2',
                  k3: String((glowLevels(rim.glow) / 255) * glowMost(rim.glow)),
                  k4: String(-128 / 255),
                  result: 'added',
                }),
              ]),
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
  const kept = primitive('feComposite', {
    in: rim ? 'added' : 'toned',
    in2: 'cover',
    operator: 'in',
    result: 'lit',
  })
  filter.append(
    ...soften,
    ...(mapped ? merges.map((merge) => merge.node) : []),
    ...(bending ? [...passes, smooth] : []),
    whole,
    intoSRGB,
    ...colour.nodes,
    ...lit,
    // What nothing lies behind stays clear; what anything lies behind is whole (the backdrop's
    // own edge is half covered where the glass's lies between device pixels).
    cover,
    kept,
    // A group's plate (group.ts): cut to its members' shapes.
    ...(cut
      ? [
          cut.node,
          primitive('feComposite', { in: 'lit', in2: 'shape', operator: 'in', result: 'lit' }),
        ]
      : []),
    outOfSRGB,
  )
  const svg = holder(filter)
  // Each merge's images and the maps they show.
  const images: SVGElement[][] = pieced.map(() => []),
    shown: string[][] = pieced.map(() => [])
  // Writes an attribute only as it changes: a filter written again is drawn again.
  const set = (node: Element, key: string, value: string) => {
    if (node.getAttribute(key) !== value) node.setAttribute(key, value)
  }
  return {
    id,
    /**
     * Gives the filter the pieces of a new lens; as many as it had, only the maps that changed are
     * swapped.
     */
    assemble(next: Lens) {
      pieced.forEach(({ node, map, name }, k) => {
        const pieces = map(next).pieces
        if (pieces.length === images[k]!.length) {
          pieces.forEach((piece, index) => {
            if (shown[k]![index] === piece.href) return
            shown[k]![index] = piece.href
            images[k]![index]!.setAttribute('href', piece.href)
          })
          return
        }
        for (const image of images[k]!) image.remove()
        shown[k] = pieces.map((piece) => piece.href)
        images[k] = pieces.map((piece, index) =>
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
    },
    /**
     * Lays `lens`'s pieces (its maps' and its coverage's) on a region `w` by `h`, each where `at`
     * puts it: x, y, width, height.
     */
    layout(
      lens: Lens,
      w: number,
      h: number,
      at: (
        piece: LensMap['pieces'][number],
        index: number,
      ) => readonly [number, number, number, number],
    ) {
      set(filter, 'width', String(w))
      set(filter, 'height', String(h))
      // The screen's own pixel, as it is now: a window moved to another screen is laid again.
      set(smooth, 'stdDeviation', smoothing())
      // Each bend's strips, the top's and the bottom's the band deep and the sides' the band wide,
      // and the face within, from a point inside the band; or, where the band reaches halfway
      // across the glass, one strip over all of it, unsized as a bend was before it had strips (so
      // that its filter reads alike at any size).
      const band = lens.band,
        nothing = [0, 0, 0, 0],
        [faced, ...rects] =
          2 * band < Math.min(w, h)
            ? [
                [band - 1, band - 1, w - 2 * band + 2, h - 2 * band + 2],
                [0, 0, w, band],
                [0, h - band, w, band],
                [0, 0, band, h],
                [w - band, 0, band, h],
              ]
            : [nothing, undefined, nothing, nothing, nothing]
      const lay = (node: Element, rect: readonly number[] | undefined) =>
        ['x', 'y', 'width', 'height'].forEach((key, index) =>
          rect ? set(node, key, String(rect[index])) : node.removeAttribute(key),
        )
      lay(face, faced)
      for (const sides of strips) sides.forEach((node, side) => lay(node, rects[side]))
      pieced.forEach(({ map }, k) =>
        map(lens).pieces.forEach((piece, index) => {
          const [x, y, width, height] = at(piece, index)
          for (const [key, value] of Object.entries({ x, y, width, height }))
            set(images[k]![index]!, key, String(value))
        }),
      )
    },
    /** How strongly `lens` bends the backdrop, 0–1; before its first map, not at all. */
    bend(lens: Lens | undefined, value: number) {
      for (const { node, span } of bends)
        node.setAttribute('scale', String(lens ? span(lens) * value : 0))
    },
    /** Turns an `add` or `lift` rim's light to `degrees`; nothing is painted again. */
    setLight(degrees: number) {
      if (!law) return
      for (const func of law.children)
        func.setAttribute('tableValues', lawTable(rim as LawRim, degrees))
    },
    /** Whether the rim is drawn: the toned backdrop alone without it, its map left as it is. */
    showRim(shown: boolean) {
      kept.setAttribute('in', rim && shown ? 'added' : 'toned')
    },
    /** The tone for the theme shown, worked out in sRGB on a display that is not. */
    look(tone: Tone | undefined, space: string | undefined) {
      colour.set(tone)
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
    },
    remove() {
      svg.remove()
      bends = []
    },
  }
}
export type GlassFilter = ReturnType<typeof glassFilter>
