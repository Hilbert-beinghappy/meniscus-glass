import {
  forwardRef,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type HTMLAttributes,
} from 'react'
import { attachGlassGroup, type GlassGroup as Group } from '../group.js'
import type { Material } from '../material.js'
import type { MaterialId } from '../materials.js'

/**
 * A glass group (attachGlassGroup): its children marked `data-glass-shape` are one glass of
 * `material`, joined where they come within `spacing` of each other. Measured again after every
 * render; made again when its material or spacing changes. Its ref is the group (`move`, `shapes`).
 */
export const GlassGroup = forwardRef<
  Group | undefined,
  HTMLAttributes<HTMLDivElement> & { spacing: number; material: MaterialId | Material }
>(function GlassGroup({ spacing, material, ...props }, ref) {
  const element = useRef<HTMLDivElement>(null),
    group = useRef<Group | undefined>(undefined)
  const look = typeof material === 'string' ? material : JSON.stringify(material)
  useLayoutEffect(() => {
    const attached = attachGlassGroup(element.current!, { material, spacing })
    group.current = attached
    return () => {
      attached.dispose()
      group.current = undefined
    }
    // The material is compared by what it is, not by which object it is.
  }, [look, spacing])
  useImperativeHandle(ref, () => group.current, [look, spacing])
  useLayoutEffect(() => group.current!.update())
  return <div ref={element} {...props} />
})
