import { useContext, useLayoutEffect, useRef } from 'react'
import { attachGlass, type AttachOptions, type Glass } from '../glass.js'
import type { Material } from '../material.js'
import type { MaterialId } from '../materials.js'
import { materialFor, type Platform, type Role } from '../roles.js'
import { GlassPlatform } from './platform.js'

/**
 * Glass by what it is for: the material its platform (GlassPlatform) gives the role, or the one
 * given here instead; and how it behaves, as attachGlass takes it.
 */
export type RoleGlass = { role: Role; material?: MaterialId | Material } & Pick<
  AttachOptions,
  'dynamic' | 'made' | 'drawnOnGlass'
>

// The options a role comes to on a platform; none where the platform has no such glass.
const byRole = (
  { role, material, ...behaviour }: RoleGlass,
  platform: Platform,
): AttachOptions | undefined => {
  const chosen = material ?? materialFor(role, platform)
  return chosen && { ...behaviour, material: chosen }
}

/**
 * Makes the element the returned ref is put on glass (attachGlass) while `enabled`, again if it is
 * swapped for another or its options change: options as attachGlass takes them, or a role.
 * `glass` is false where the role has no glass on the platform, and the element is left as it is.
 * `setStrength` sets how strongly it bends (0–1), and `--glass-pressure` on it, whether or not it
 * is glass; `setLight` turns its rim's light.
 */
export function useGlass<T extends HTMLElement>(
  options: AttachOptions | RoleGlass,
  enabled = true,
) {
  const platform = useContext(GlassPlatform),
    attach = 'role' in options ? byRole(options, platform) : options
  const ref = useRef<T>(null),
    strength = useRef(attach?.dynamic ? 0 : 1),
    light = useRef<number | undefined>(undefined),
    attachment = useRef<{ element: T; key: string; glass: Glass } | undefined>(undefined)
  const setStrength = (value: number) => {
    strength.current = Math.max(0, value)
    if (attachment.current) attachment.current.glass.setStrength(value)
    else ref.current?.style.setProperty('--glass-pressure', String(Math.min(1, strength.current)))
  }
  const setLight = (degrees: number) => {
    light.current = degrees
    attachment.current?.glass.setLight(degrees)
  }
  const look = !attach
    ? ''
    : 'material' in attach
      ? typeof attach.material === 'string'
        ? attach.material
        : JSON.stringify(attach.material)
      : `${attach.lens}/${attach.sized}/${attach.dockRim}`
  const key = `${look}/${attach?.drawnOnGlass}/${attach?.dynamic}`
  useLayoutEffect(() => {
    const element = enabled && attach ? ref.current : null
    if (attachment.current?.element === element && attachment.current?.key === key) return
    attachment.current?.glass.dispose()
    attachment.current = undefined
    if (!element) return
    const glass = attachGlass(element, { ...attach!, strength: strength.current })
    if (light.current !== undefined) glass.setLight(light.current)
    attachment.current = { element, key, glass }
  })
  useLayoutEffect(
    () => () => {
      attachment.current?.glass.dispose()
      attachment.current = undefined
    },
    [],
  )
  return { ref, setStrength, setLight, glass: !!attach, platform }
}
