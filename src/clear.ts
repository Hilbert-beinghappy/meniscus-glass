import type { Bend, Points } from './material.js'

/*
 * Clear glass's bend (SwiftUI's `.glassEffect(.clear)`), iOS's measured and the Mac's taken to be
 * the same (no Mac capture was at hand for this).
 *
 * Read off iOS 27.2 at 3x with the native A/B's harness (scripts/native-ab) drawing clear glass of
 * eleven sizes over phase-shifted fringes (periods of 36 and 40 device pixels, across and down):
 * each pixel's phase says where on the backdrop its light comes from, to a few hundredths of a
 * pixel. Nothing is magnified. A pixel d in from the edge shows what lies further in along the
 * normal by
 *
 *     min(m, 46.19) / 46.19 · F(d · max(1, 27.74 / m)),    m half the glass's short side,
 *
 * F (`clearPull`, pt) falling from 54pt at the edge to nothing 20.17pt in: glass under 92pt across
 * pulls in proportion to its size, and glass under 55pt squeezes the band to fit as well. Down the
 * straight sides of seven shapes this fits to 0.03 device pixels (rms); circles, to their own
 * reading.
 *
 * Round a corner the pull points as the normal of a round corner 1.542 times as large would
 * (`extent`), and its depth is measured off a squarer one, the 3.678-norm of the same extent
 * (`power`): fitted to an 8pt corner to 0.05 pixels. Where the short side leaves no room for the
 * larger corner (a capsule's end, a circle) both are round. Fused glass (fuse.ts) keeps `turn`
 * and its shape's own depth: a member of a group bends up to a few points otherwise in its corners.
 * Against native's own pixels the field over all eleven shapes lies within 0.33 device pixels
 * (median) and 1.14 (nine in ten); what is left is native's corner outline, a continuous curve
 * where this one is an arc.
 */
const clearPull: Points = [
  [0, 54.12],
  [0.167, 51.33],
  [0.5, 46.67],
  [0.833, 42.95],
  [1.167, 39.89],
  [1.5, 37.27],
  [1.833, 34.96],
  [2.167, 32.89],
  [2.5, 30.99],
  [2.833, 29.25],
  [3.167, 27.64],
  [3.5, 26.12],
  [3.833, 24.72],
  [4.5, 22.11],
  [5.5, 18.7],
  [6.5, 15.76],
  [7.5, 13.18],
  [8.5, 10.93],
  [9.5, 8.95],
  [10.5, 7.22],
  [11.5, 5.7],
  [12.5, 4.4],
  [13.5, 3.27],
  [14.5, 2.33],
  [15.5, 1.55],
  [16.5, 0.93],
  [17.5, 0.48],
  [18.5, 0.18],
  [19.167, 0.06],
  [19.5, 0.03],
  [19.833, 0.01],
  [20.167, 0],
]
export const clearBend = {
  profile: { law: 'sized', points: clearPull, full: 46.19, narrow: 27.74 },
  turn: 1.4,
  corner: { extent: 1.542, power: 3.678 },
} as const satisfies Bend
