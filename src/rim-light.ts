import { gpuCompositing, opaque } from './environment.js'

/*
 * Light catches a rim where the pointer is near (css/glass.css: `--rim-light`): one listener, a
 * frame at a time, writes where the pointer is only on the rims within reach of it, and takes it
 * back from those it has left; the rest of the page is never restyled. Off where the glass is not
 * glass (without transparency or GPU compositing).
 */
const lit = new Set<HTMLElement>()
let near = new Set<HTMLElement>(),
  pointer: { x: number; y: number } | undefined,
  frame = 0,
  listening = false
// The light's reach (css/glass.css), and a little more.
const reach = 120
const light = () => {
  frame = 0
  const shown = pointer && !opaque() && gpuCompositing()
  // Every box read first, then written: the pointer's place within each rim it reaches.
  const next = new Map<HTMLElement, DOMRect>()
  if (shown)
    for (const element of lit) {
      const box = element.getBoundingClientRect()
      const dx = Math.max(box.left - pointer!.x, 0, pointer!.x - box.right),
        dy = Math.max(box.top - pointer!.y, 0, pointer!.y - box.bottom)
      if (dx * dx + dy * dy <= reach * reach) next.set(element, box)
    }
  for (const element of near)
    if (!next.has(element)) {
      element.style.removeProperty('--pointer-x')
      element.style.removeProperty('--pointer-y')
    }
  for (const [element, box] of next) {
    element.style.setProperty('--pointer-x', `${pointer!.x - box.left}px`)
    element.style.setProperty('--pointer-y', `${pointer!.y - box.top}px`)
  }
  near = new Set(next.keys())
}
function listen() {
  listening = true
  addEventListener(
    'pointermove',
    (event) => {
      pointer = { x: event.clientX, y: event.clientY }
      frame ||= requestAnimationFrame(light)
    },
    { passive: true },
  )
  document.documentElement.addEventListener('pointerleave', () => {
    pointer = undefined
    frame ||= requestAnimationFrame(light)
  })
}

/** Lets light catch `element`'s rim where the pointer is near, until the returned call. */
export function followPointer(element: HTMLElement) {
  if (!listening) listen()
  lit.add(element)
  element.dataset.rimLight = ''
  frame ||= requestAnimationFrame(light)
  return () => {
    lit.delete(element)
    near.delete(element)
    delete element.dataset.rimLight
    element.style.removeProperty('--pointer-x')
    element.style.removeProperty('--pointer-y')
  }
}
