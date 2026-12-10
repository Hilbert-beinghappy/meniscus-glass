import type { Bend } from './material.js'

/*
 * Clear glass's bend (SwiftUI's `.glassEffect(.clear)`), iOS's and the Mac's alike.
 *
 * What lies behind it, it bends as a lens and all but leaves sharp. Read off the README's
 * composites (docs/media/native-ios.webp and native-macos.webp, the captures shown at 2x and
 * encoded lossy; no raw capture was at hand), tracing which row of the picture each row of a panel
 * and a capsule shows down their straight top and bottom (measure.py `bend`): nothing is magnified
 * (22 to 36pt in, a row shows itself to within 0.6%), but a pixel d in from the edge shows what
 * lies φ(d) of the way from it to the middle (m, half the short side), φ = 0.931·(e^(−d/8.14) −
 * e^(−18.44/8.14)) / (1 − e^(−18.44/8.14)) to 18.44pt in: 46.6pt further in at the edge of a 100pt
 * panel (m 50), 24pt 4pt in, 2pt or more for 15pt; 20.5pt, 9.6pt and 10pt in a 44pt capsule (m 22).
 * Fitted to the panel (iOS and Mac alike, to 0.14 and 0.27pt) and the capsule (0.34pt) at once
 * (glass more than 100pt across its short side bends as one 100pt across: `most` 50, the largest
 * measured). Out to where it
 * turns back (13.4pt in on the panel) it shows the band from 16.8 to 46.6pt in, mirrored and
 * squeezed; from there to 18.44pt in, the backdrop stretched, 1.7 times at the end and more toward
 * the turn: the look of a magnifying edge. Round a corner its normal turns as a 1.4-times radius's
 * would (the panels fit best at 1.4 of 1 to 2). Blurred 1pt: under this bend the composite's
 * circle, capsule and panel fit σ 1.05, and drawn and shown as the composite shows it the panel
 * keeps 0.41 and 0.34 of the picture's detail (light, dark), the native 0.43 and 0.37 (0.75pt kept
 * 0.49 and 0.44; 1.75pt, 0.31 and 0.22).
 */
export const clearBend = {
  profile: { law: 'middle', share: 0.931, decay: 8.14, width: 18.44, most: 50 },
  turn: 1.4,
} as const satisfies Bend
