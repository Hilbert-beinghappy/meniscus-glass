import { useContext, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import type { Material } from '../material.js'
import { materials } from '../materials.js'
import { capturePointer } from '../pointer.js'
import { materialFor } from '../roles.js'
import { clamp } from '../spring.js'
import { usePress } from './hooks.js'
import { GlassPlatform } from './platform.js'
import { classes, type Surface } from './surfaces.js'
import { useGlass } from './use-glass.js'

/*
 * Control Center (iOS 26, macOS 27): modules, round buttons and small capsules of glass, each its
 * own; on iOS they lie over the `scrim.controls` scrim, on the Mac over the desktop. Where their
 * rims' light can turn (iOS), it turns with the device's tilt (tilt.ts).
 */

/** A Control Center module, of the `module` glass. */
export function ControlModule({
  role = 'module',
  material,
  className,
  children,
  ...rest
}: Surface & Omit<HTMLAttributes<HTMLDivElement>, 'role'>) {
  const glass = useGlass<HTMLDivElement>({ role, material, tilt: true })
  return (
    <div
      {...rest}
      ref={glass.ref}
      className={classes('meniscus-glass-surface meniscus-glass-module', className)}
      data-glass={glass.glass ? role : undefined}
      data-role={role}
      data-platform={glass.platform}
    >
      {children}
    </div>
  )
}

/*
 * A button switched on (measured on iOS 26; the Mac's the same): white, Y about 250 with half the
 * backdrop's colour left in it, and no bright rim. The same glass, its tone and rim changed.
 */
const switchedOn: Partial<Material> = { tone: { curve: [250, 0], gain: 0.5 }, rim: undefined }

/**
 * A Control Center button that switches something: round (`module.button`, 70pt on iOS, 64 on the
 * Mac) or a small capsule (`module.capsule`). Pressed it bulges; on, it is white, keeping some of
 * the colour behind it, its glyph in the accent.
 */
export function ControlButton({
  label,
  on,
  onChange,
  kind = 'round',
  role = kind === 'round' ? 'module.button' : 'module.capsule',
  material,
  className,
  children,
}: Surface & {
  label: string
  on: boolean
  onChange(on: boolean): void
  kind?: 'round' | 'capsule'
  className?: string
  children: ReactNode
}) {
  const platform = useContext(GlassPlatform),
    chosen = material ?? materialFor(role, platform)
  const glass = useGlass<HTMLButtonElement>({
      role,
      tilt: true,
      material:
        on && chosen
          ? { ...(typeof chosen === 'string' ? materials[chosen] : chosen), ...switchedOn }
          : material,
    }),
    press = usePress<HTMLButtonElement>('compact')
  return (
    <button
      ref={(node) => {
        glass.ref.current = node
        press.current = node
      }}
      type="button"
      aria-label={label}
      aria-pressed={on}
      className={classes('meniscus-glass-surface meniscus-glass-cc-button', className)}
      data-kind={kind}
      data-glass={glass.glass ? role : undefined}
      data-role={role}
      data-platform={glass.platform}
      data-press
      onClick={() => onChange(!on)}
    >
      <span className="meniscus-glass-content">{children}</span>
    </button>
  )
}

/**
 * A Control Center slider (brightness, volume): a capsule of the `module` glass filled with opaque
 * white up to its value, following the capsule's outline. Dragged, it moves by as much as the
 * pointer does along it; keys move it by 5 %. Its value is 0–1.
 */
export function ControlSlider({
  label,
  value,
  onChange,
  orientation = 'vertical',
  role = 'module',
  material,
  className,
  children,
}: Surface & {
  label: string
  value: number
  onChange(value: number): void
  orientation?: 'vertical' | 'horizontal'
  className?: string
  children?: ReactNode
}) {
  const glass = useGlass<HTMLDivElement>({ role, material, tilt: true }),
    vertical = orientation === 'vertical',
    level = clamp(value, 0, 1)
  return (
    <div
      ref={glass.ref}
      role="slider"
      aria-label={label}
      aria-orientation={orientation}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(level * 100)}
      tabIndex={0}
      className={classes('meniscus-glass-surface meniscus-glass-cc-slider', className)}
      style={{ '--level': level } as CSSProperties}
      data-orientation={orientation}
      data-glass={glass.glass ? role : undefined}
      data-role={role}
      data-platform={glass.platform}
      onKeyDown={(event) => {
        const step = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05 }[
          event.key
        ]
        if (step === undefined) return
        event.preventDefault()
        onChange(clamp(Math.round((level + step) * 100) / 100, 0, 1))
      }}
      onPointerDown={(event) => {
        if (event.button !== 0 || !event.isPrimary) return
        const box = event.currentTarget.getBoundingClientRect(),
          start = vertical ? event.clientY : event.clientX,
          span = vertical ? box.height : box.width
        capturePointer(
          event.currentTarget,
          event.nativeEvent,
          (move) =>
            onChange(
              clamp(level + (vertical ? start - move.clientY : move.clientX - start) / span, 0, 1),
            ),
          () => {},
        )
      }}
    >
      <span className="meniscus-glass-cc-fill" aria-hidden="true" />
      <span className="meniscus-glass-content">{children}</span>
    </div>
  )
}
