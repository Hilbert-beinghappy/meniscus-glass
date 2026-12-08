import { clamp } from './spring.js'

/*
 * Control Center's rim light turns with the device's tilt (docs/controls.md §3); it was measured
 * at two angles, 72° and 89°. How the tilt maps onto them is inferred: tilted sideways (gamma)
 * from −45° to +45°, the light turns from 72° to 89°, linearly; where no tilt is reported (a
 * desktop), the pointer across the window turns it, from its left edge to its right. Once the
 * device reports a tilt, the pointer no longer turns it. One pair of listeners serves every glass,
 * and the light is turned at most once a frame.
 */
export const tiltLight = { least: 72, most: 89 } as const

const span = tiltLight.most - tiltLight.least
/** The light's angle for a sideways tilt of `gamma` degrees. */
export const fromTilt = (gamma: number) =>
  tiltLight.least + (span * (clamp(gamma / 45, -1, 1) + 1)) / 2
/** The light's angle for the pointer at `x` across a window `width` wide. */
export const fromPointer = (x: number, width: number) =>
  tiltLight.least + span * clamp(x / width, 0, 1)

const followers = new Set<(degrees: number) => void>()
let angle: number | undefined,
  tilted = false,
  listening = false,
  frame = 0
const turn = (degrees: number) => {
  angle = degrees
  frame ||= requestAnimationFrame(() => {
    frame = 0
    for (const follow of followers) follow(angle!)
  })
}
function listen() {
  listening = true
  addEventListener('deviceorientation', (event) => {
    // A desktop without the sensor reports one event, empty.
    if (event.gamma === null) return
    tilted = true
    turn(fromTilt(event.gamma))
  })
  addEventListener(
    'pointermove',
    (event) => {
      if (!tilted) turn(fromPointer(event.clientX, innerWidth))
    },
    { passive: true },
  )
}

/**
 * Calls `follow` with the light's angle whenever the tilt (or the pointer) turns it, and at once
 * if it has turned before, until the returned call.
 */
export function followTilt(follow: (degrees: number) => void) {
  if (!listening) listen()
  followers.add(follow)
  if (angle !== undefined) follow(angle)
  return () => {
    followers.delete(follow)
  }
}
