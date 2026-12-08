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

let sequence = 0

/**
 * A glass's filter, as its material asks (design.md §1), in a hidden svg of its own: its map's
 * pieces merged; the blurred backdrop bent by them (where it bends), smoothed, toned in sRGB and
 * lit by the rim; kept where anything lies behind; and, `shaped`, cut to a group's shapes by its
 * coverage (Lens.cut: group.ts, track.ts).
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
  const kept = primitive('feComposite', {
    in: rim ? 'added' : 'toned',
    in2: 'cover',
    operator: 'in',
    result: 'lit',
  })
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
