import { dockLens, dockRims, dockTones } from './dock.js'
import { ios } from './ios.js'
import { macos } from './macos.js'
import { blurOf, type Material } from './material.js'

/*
 * The macOS Dock's glass (dock.ts): its lens, tone and rim as measured, blurred by the stylesheet's
 * 2pt. A pane that carries text (`macos.pane`) is blurred as Apple's clear glass blurs a pane of
 * its size, measured on NSGlassEffectView over the same pictures (the native captures, fitted with
 * a Gaussian and a straight tone): 10pt for a pane 42pt across its short side, 20pt for 148pt and
 * 245pt, so σ = min(20, 0.24 × the short side); its rim is drawn thinner than the Dock's own (the
 * owner found it thick), and past 200pt across it reads as a sheet of glass the window floats,
 * with no rim (only its lens bends the picture at the border).
 */
const dock = {
  bend: { profile: { law: 'exp', ...dockLens }, turn: 1.4 },
  tone: dockTones,
  rim: { mode: 'table', table: dockRims, width: 'dock' },
  pointerLight: true,
} as const satisfies Material
const sizedBlur = { share: 0.24, most: 20 }

/*
 * The original options, each a material: `pane` the Dock's glass; `lens` a control held under the
 * finger, the clear lens of WWDC25 219 (a band a fifth of the corner's radius wide, at least 3pt,
 * showing what lies 2.16 times as deep), lit by the Dock's rim and given no colour; `slider` a
 * held slider's thumb (a band a tenth of the radius, at least 1pt, showing what lies 6 times as
 * deep), with no rim or colour (its own stylesheet gives it). `sized` blurs it as `macos.pane`
 * and draws no rim past 200pt across; `dockRim` draws the rim the Dock's own width.
 */
export type LensName = 'pane' | 'lens' | 'slider'
/** How a piece of glass bends, is lit and blurred: the original options. */
export interface GlassOptions {
  lens: LensName
  /**
   * A pane that carries text, blurred and lit by its short side: blurred as Apple's clear glass
   * blurs a pane of its size, and past 200pt across read as a sheet of glass the window floats,
   * with no rim (only its lens bends the picture at the border).
   */
  sized?: boolean
  /** The rim as wide as the Dock's own, rather than the thinner default. */
  dockRim?: boolean
}
const held: Record<LensName, Material> = {
  pane: dock,
  lens: {
    bend: { profile: { law: 'corner', share: 0.19, least: 3, pull: 2.16, power: 4 }, turn: 1 },
  },
  slider: {
    bend: { profile: { law: 'corner', share: 0.1, least: 1, pull: 6, power: 0.5 }, turn: 1 },
  },
}
export function materialOf(options: GlassOptions): Material {
  return {
    ...held[options.lens],
    ...(options.sized && { blur: sizedBlur }),
    // The slider's thumb draws the Dock's rim on nothing.
    rim: {
      ...dock.rim,
      width: options.dockRim ? 'dock' : 'thin',
      upTo: options.lens === 'slider' ? 0 : options.sized ? 200 : undefined,
    },
    pointerLight: true,
  }
}

/**
 * Every material by name: `macos.*` the Mac's (macos.ts; `macos.control`, `macos.lens` and
 * `macos.slider` the original options' `pane`, `lens` and `slider`), `ios.*` the iPhone's (ios.ts).
 */
export const materials = {
  'macos.dock': dock,
  'macos.pane': {
    ...dock,
    blur: sizedBlur,
    rim: { ...dock.rim, width: 'thin', upTo: 200 },
  },
  'macos.control': materialOf({ lens: 'pane' }),
  'macos.lens': materialOf({ lens: 'lens' }),
  'macos.slider': materialOf({ lens: 'slider' }),
  ...macos,
  ...ios,
} as const satisfies Record<string, Material>
export type MaterialId = keyof typeof materials

/** A text-carrying pane's blur σ for its short side (pt): `macos.pane`'s. */
export const paneBlur = (short: number) => blurOf(materials['macos.pane'], short)!
