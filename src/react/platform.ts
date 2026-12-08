import { createContext, useContext } from 'react'
import type { Platform } from '../roles.js'

/**
 * The platform the glass below is drawn for: every role takes that platform's material
 * (roles.ts). The Mac unless a provider says otherwise (`<GlassPlatform value="ios">`).
 */
export const GlassPlatform = createContext<Platform>('macos')

/** The controls whose look a Mac app may take from iOS (GlassLooks). */
export type LookControl = 'segmented' | 'switch' | 'slider' | 'sidebar'
/** For each control named, the platform whose look it takes; one not named takes its own. */
export type Looks = Partial<Record<LookControl, Platform>>

/**
 * The controls below that a Mac app draws as iOS does (`<GlassLooks value={{ segmented: 'ios'
 * }}>`): each takes iOS's shape, fills, selection and shadow, and its held thumb iOS's glass, at
 * the Mac's density (its height and its 13pt type, docs/controls.md); its accent and text stay the
 * Mac's. Under GlassPlatform ios every control is iOS's already, and the looks change nothing.
 */
export const GlassLooks = createContext<Looks>({})

/**
 * The look a control is drawn in (`data-look`, which its styles follow) and the platform it is
 * drawn for (`data-platform`: its density, its accent, its materials but its own thumb's).
 */
export function useLook(control: LookControl) {
  const platform = useContext(GlassPlatform),
    chosen = useContext(GlassLooks)[control]
  const look: Platform = platform === 'macos' ? (chosen ?? platform) : platform
  return { platform, look }
}
