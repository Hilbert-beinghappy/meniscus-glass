import { sampleSpring, springs } from './spring.js'

const svgNamespace = 'http://www.w3.org/2000/svg'
const quarter = (4 / 3) * Math.tan(Math.PI / 8)

// Pull the middle of one rounded corner outward with a smooth displacement.
// The displacement has zero slope where the corner joins the straight edges.
export function liquidPath(
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  reach: number,
  point: (x: number, y: number) => string,
) {
  const right = x + width
  const bottom = y + height
  const r = Math.min(radius, width / 2, height / 2)
  const handle = quarter * r
  const segments = 8
  const arc = Math.PI / 2
  const pull = 0.88 * reach
  const tension = Math.min(0.68, (0.48 * reach) / r)
  const corner = Array.from({ length: segments + 1 }, (_, index) => {
    const t = index / segments
    const sin = Math.sin(arc * t)
    const cos = Math.cos(arc * t)
    const wave = Math.sin(Math.PI * t)
    const shift = pull * wave ** 3
    const slope = 3 * Math.PI * pull * wave ** 2 * Math.cos(Math.PI * t)
    // Narrow both sides of the stretch while the tip keeps its own roundness.
    const neckWave = Math.sin(2 * Math.PI * t)
    const pinch = tension * neckWave ** 2
    const cross = (r * (cos - sin)) / 2
    const sideways = pinch * cross
    const sidewaysSlope =
      4 * Math.PI * tension * neckWave * Math.cos(2 * Math.PI * t) * cross -
      (pinch * r * arc * (sin + cos)) / 2
    return {
      x: x + r - r * sin - shift - sideways,
      y: bottom - r + r * cos + shift - sideways,
      dx: -r * arc * cos - slope - sidewaysSlope,
      dy: -r * arc * sin + slope - sidewaysSlope,
    }
  })
  const tangent = 1 / (3 * segments)
  const tail = corner.slice(1).map((next, index) => {
    const from = corner[index]!
    const startHandle = point(from.x + from.dx * tangent, from.y + from.dy * tangent)
    const endHandle = point(next.x - next.dx * tangent, next.y - next.dy * tangent)
    return `C ${startHandle} ${endHandle} ${point(next.x, next.y)}`
  })

  return [
    `M ${point(x + r, y)} L ${point(right - r, y)}`,
    `C ${point(right - r + handle, y)} ${point(right, y + r - handle)} ${point(right, y + r)}`,
    `L ${point(right, bottom - r)}`,
    `C ${point(right, bottom - r + handle)} ${point(right - r + handle, bottom)} ${point(right - r, bottom)}`,
    `L ${point(x + r, bottom)}`,
    ...tail,
    `L ${point(x, y + r)}`,
    `C ${point(x, y + r - handle)} ${point(x + r - handle, y)} ${point(x + r, y)} Z`,
  ].join(' ')
}

const clamp = (value: number) => Math.min(1, Math.max(0, value))

export interface DropOptions {
  /** Whether it is one's own (it grows from its bottom right corner) or the other's (bottom left). */
  outgoing: boolean
  /** Where it rises from (the composer's text), or a little way below where it lands. */
  origin?: DOMRect
  /** How far it may rise, given where its surface lies once it reaches past its pane: no further
   * than a list's own bottom space, so its scrolling never changes. */
  room(box: DOMRect): number
}

/*
 * A pane enters as a drop: its surface (the glass behind it, `surface`) grows from a small drop at
 * its corner into its full shape along one spring, stretching a tail toward where it came from as
 * it moves fastest, while its content (`copy`) scales up from the growing corner and inks in, and
 * the whole pane (the surface's parent) rises from `origin`. The surface is marked `data-liquid`
 * while it enters; its stylesheet lets it reach past the pane by its padding (inline and bottom),
 * the room the tail stretches into.
 */
export function dropIn(surface: HTMLElement, copy: HTMLElement, options: DropOptions) {
  const pane = surface.parentElement!
  const { outgoing, origin } = options
  // The drop reaches past its pane only while it enters; measure it so.
  surface.dataset.liquid = ''

  const box = surface.getBoundingClientRect()
  const copyBox = copy.getBoundingClientRect()
  const style = getComputedStyle(surface)
  const inline = parseFloat(style.paddingInlineStart)
  const bottom = parseFloat(style.paddingBottom)
  const width = box.width - 2 * inline
  const height = box.height - bottom
  const radius = parseFloat(style.borderTopLeftRadius)
  const startWidth = Math.min(width, Math.max(36, width * 0.2))
  const startHeight = Math.min(height, Math.max(22, height * 0.4))

  // While a list is still gliding to its end the pane may sit below where it rises from, so the
  // rise can be upward or downward.
  const rise = Math.min(
    options.room(box),
    origin ? origin.top + origin.height / 2 - (box.top + height - startHeight / 2) : 10,
  )

  // The content scales from the drop's growing corner to whatever the glass can hold.
  const side = outgoing ? box.right - inline - copyBox.right : copyBox.left - box.left - inline
  const under = box.top + height - copyBox.bottom
  const fit = (w: number, h: number) =>
    clamp(Math.min((w - side) / copyBox.width, (h - under) / copyBox.height))

  // One spring carries the whole entry, sampled per frame so every property keeps
  // its velocity: no keyframe stops the drop halfway.
  const samples = sampleSpring(springs.bubble)
  const fastest = Math.max(...samples.map((sample) => sample.velocity))
  const last = samples.length - 1
  const frames = samples.map(({ value, velocity }, index) => {
    const grow = Math.min(1, value)
    const w = startWidth + (width - startWidth) * grow
    const h = startHeight + (height - startHeight) * grow
    // The tail is the drop's stretch: longest at full speed, gone once it rests.
    const reach = (Math.max(0, velocity) / fastest) * (bottom - 6)
    const px = (x: number) => (outgoing ? box.width - x : x)
    const path = liquidPath(
      inline,
      height - h,
      w,
      h,
      radius,
      reach,
      (x, y) => `${px(x).toFixed(2)} ${y.toFixed(2)}`,
    )
    const settle = clamp((index / last - 0.5) / 0.5)
    return {
      offset: index / last,
      contour: `path("${path}")`,
      glass: Math.min(1, 0.55 + 1.5 * value),
      lift: `translateY(${((1 - value) * rise).toFixed(2)}px)`,
      scale: `scale(${fit(w, h).toFixed(4)})`,
      ink: clamp((value - 0.55) / 0.35),
      settle,
    }
  })

  const outline = document.createElementNS(svgNamespace, 'svg')
  const edge = document.createElementNS(svgNamespace, 'path')
  outline.dataset.liquidOutline = ''
  outline.setAttribute('aria-hidden', 'true')
  outline.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`)
  edge.setAttribute('fill', 'none')
  edge.setAttribute('stroke', 'currentColor')
  edge.setAttribute('stroke-width', '1.1')
  outline.append(edge)
  surface.after(outline)

  const timing: KeyframeAnimationOptions = {
    duration: (last * 1000) / 60,
    easing: 'linear',
    fill: 'backwards',
  }
  const glass = surface.animate(
    frames.map(({ offset, contour, glass }) => ({ offset, clipPath: contour, opacity: glass })),
    timing,
  )
  const others = [
    pane.animate(
      frames.map(({ offset, lift }) => ({ offset, transform: lift })),
      timing,
    ),
    edge.animate(
      frames.map(({ offset, contour, glass, settle }) => ({
        offset,
        d: contour,
        opacity: glass * (1 - settle),
      })),
      timing,
    ),
    copy.animate(
      frames.map(({ offset, scale, ink }) => ({
        offset,
        transform: scale,
        transformOrigin: outgoing ? '100% 100%' : '0 100%',
        opacity: ink,
      })),
      timing,
    ),
    // The resting rim returns while the drawn edge fades, so the end has no switch.
    ...(['::before', '::after'] as const).map((pseudoElement) =>
      surface.animate([{ opacity: 0 }, { opacity: 0, offset: 0.5 }], {
        ...timing,
        pseudoElement,
      }),
    ),
  ]
  const finish = () => {
    for (const animation of others) animation.cancel()
    delete surface.dataset.liquid
    outline.remove()
  }
  void glass.finished.then(finish, finish)
}
