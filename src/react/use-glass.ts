import { useLayoutEffect, useRef } from 'react'
import { attachGlass, type AttachOptions, type Glass } from '../glass.js'

/**
 * Makes the element the returned ref is put on glass (attachGlass) while `enabled`, again if it is
 * swapped for another or its options change. `setStrength` sets how strongly it bends (0–1), and
 * `--glass-pressure` on it, whether or not it is glass.
 */
export function useGlass<T extends HTMLElement>(options: AttachOptions, enabled = true) {
  const ref = useRef<T>(null),
    strength = useRef(options.dynamic ? 0 : 1),
    attachment = useRef<{ element: T; key: string; glass: Glass } | undefined>(undefined)
  const setStrength = (value: number) => {
    strength.current = Math.max(0, value)
    if (attachment.current) attachment.current.glass.setStrength(value)
    else ref.current?.style.setProperty('--glass-pressure', String(Math.min(1, strength.current)))
  }
  const key = `${options.lens}/${options.sized}/${options.dockRim}/${options.drawnOnGlass}/${options.dynamic}`
  useLayoutEffect(() => {
    const element = enabled ? ref.current : null
    if (attachment.current?.element === element && attachment.current?.key === key) return
    attachment.current?.glass.dispose()
    attachment.current = undefined
    if (!element) return
    attachment.current = {
      element,
      key,
      glass: attachGlass(element, { ...options, strength: strength.current }),
    }
  })
  useLayoutEffect(
    () => () => {
      attachment.current?.glass.dispose()
      attachment.current = undefined
    },
    [],
  )
  return { ref, setStrength }
}
