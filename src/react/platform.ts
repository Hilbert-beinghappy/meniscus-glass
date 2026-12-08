import { createContext } from 'react'
import type { Platform } from '../roles.js'

/**
 * The platform the glass below is drawn for: every role takes that platform's material
 * (roles.ts). The Mac unless a provider says otherwise (`<GlassPlatform value="ios">`).
 */
export const GlassPlatform = createContext<Platform>('macos')
