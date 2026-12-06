import { useLayoutEffect, useRef } from 'react'
import { attachGlass, type AttachOptions, type Glass } from '../glass.js'

/**
 * Makes the element the returned ref is put on glass (attachGlass) while `enabled`, again if it is
 * swapped for another or its options change. `setStrength` sets how strongly it bends (0–1), and
 * `--glass-pressure` on it, whether or not it is glass; `setLight` turns its rim's light.
 */
export function useGlass<T extends HTMLElement>(options: AttachOptions, enabled = true) {
  const ref = useRef<T>(null),
    strength = useRef(options.dynamic ? 0 : 1),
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
  const look =
    'material' in options
      ? typeof options.material === 'string'
        ? options.material
        : JSON.stringify(options.material)
      : `${options.lens}/${options.sized}/${options.dockRim}`
  const key = `${look}/${options.drawnOnGlass}/${options.dynamic}`
  useLayoutEffect(() => {
    const element = enabled ? ref.current : null
    if (attachment.current?.element === element && attachment.current?.key === key) return
    attachment.current?.glass.dispose()
    attachment.current = undefined
    if (!element) return
    const glass = attachGlass(element, { ...options, strength: strength.current })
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
  return { ref, setStrength, setLight }
}
