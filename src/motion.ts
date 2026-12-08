import { clamp } from './spring.js'

/*
 * How things move with a list, measured on iOS 26 in Notification Center (docs/controls.md §3).
 * Glass that moves is the glass at rest: no blur for its speed, no change to its shape or rim.
 */

/**
 * A header (a title, its close button) comes in with the list's travel: over 24pt its opacity
 * rises 0.22 → 1 and its blur falls 3 → 0 px (both ends measured; linear between, inferred).
 */
export const reveal = { travel: 24, opacity: [0.22, 1], blur: [3, 0] } as const
/**
 * An item entering the stack at a list's bottom edge slides out from beneath the one above it,
 * not fading: while its centre crosses the last 45pt before the edge, its scale falls 1 → 0.87,
 * linearly (measured).
 */
export const stack = { span: 45, scale: [1, 0.87] } as const

const along = ([from, to]: readonly [number, number], share: number) =>
  from + (to - from) * clamp(share, 0, 1)

/** The header's opacity and blur (px) after the list has travelled `travel` pt. */
export const revealed = (travel: number) => ({
  opacity: along(reveal.opacity, travel / reveal.travel),
  blur: along(reveal.blur, travel / reveal.travel),
})

/** The scale of an item whose centre lies `above` pt above the stack's edge. */
export const stacked = (above: number) => along(stack.scale, 1 - above / stack.span)
