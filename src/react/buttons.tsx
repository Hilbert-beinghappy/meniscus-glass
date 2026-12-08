import {
  forwardRef,
  useContext,
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { setRef, usePress } from './hooks.js'
import { GlassPlatform } from './platform.js'
import { classes, Glass, type Surface } from './surfaces.js'
import { useGlass } from './use-glass.js'

/**
 * round: a button as wide as it is tall (a close button, the lock screen's torch); capsule: one
 * that carries words; toolbar: an icon in a toolbar or a bar.
 */
export type ButtonKind = 'round' | 'capsule' | 'toolbar'
/**
 * The platform's button styles (SwiftUI's on macOS 27 and iOS 27): secondary, the glass alone
 * (`.glass`); primary, the accent with a white label (`.glassProminent`), disabled the glass alone;
 * destructive, the glass with its label in the danger colour; plain and borderless, never glass,
 * the label alone in the text's colour (`.plain`, AppKit's borderless: a message's actions on a
 * frost that comes and goes); bordered, never glass, a faint fill under the label (`.bordered`).
 */
export type ButtonVariant =
  'primary' | 'secondary' | 'plain' | 'destructive' | 'borderless' | 'bordered'
/** The Mac's 24, 28 and 36; iOS's 34, 44 and 50. */
export type ButtonSize = 'small' | 'regular' | 'large'
export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'role'> &
  Surface & {
    kind?: ButtonKind
    variant?: ButtonVariant
    size?: ButtonSize
    /** Busy: disabled and `aria-busy`, a spinner beside its label; a host's own `aria-busy` stays. */
    loading?: boolean
  }

/**
 * A button of glass, the `control` role's unless given another (`control.round` over a
 * wallpaper); everything a <button> takes is passed on, its ref included. Pressed, it bulges and
 * glows where it is held (usePress: 1.08 for a round one, 1.03 otherwise); disabled, its content
 * fades to 0.4 and the glass stays; selected (`aria-pressed`), a capsule's content takes the
 * accent and a toolbar button's sits on an accent chip. A capsule's label wraps rather than being
 * cut. On another glass (a group, a sheet) it is drawn on that glass, with no filter of its own.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    kind = 'capsule',
    variant = 'secondary',
    size = 'regular',
    loading = false,
    role = 'control',
    material,
    disabled,
    className,
    children,
    ...rest
  },
  ref,
) {
  const glassy = variant !== 'borderless' && variant !== 'plain' && variant !== 'bordered'
  const glass = useGlass<HTMLButtonElement>({ role, material, drawnOnGlass: true }, glassy),
    press = usePress<HTMLButtonElement>(kind === 'round' ? 'compact' : 'command')
  return (
    <button
      type="button"
      {...rest}
      ref={(node) => {
        glass.ref.current = node
        press.current = node
        setRef(ref, node)
      }}
      disabled={disabled || loading}
      aria-busy={loading || rest['aria-busy'] || undefined}
      className={classes('meniscus-glass-surface meniscus-glass-button', className)}
      data-kind={kind}
      data-variant={variant}
      data-size={size}
      data-glass={glass.glass && glassy ? role : undefined}
      data-role={role}
      data-platform={glass.platform}
      data-press
    >
      <span className="meniscus-glass-content">
        {loading && <span className="meniscus-glass-spinner" aria-hidden="true" />}
        {children}
      </span>
    </button>
  )
})

/** Buttons that share one capsule of glass, the `bar` role's; they are drawn on it. */
export function ButtonGroup({
  label,
  role = 'bar',
  material,
  className,
  children,
}: Surface & { label: string; className?: string; children: ReactNode }) {
  return (
    <Glass
      role={role}
      material={material}
      ariaRole="group"
      aria-label={label}
      className={classes('meniscus-glass-group', className)}
    >
      {children}
    </Glass>
  )
}

/** Arrow keys move the focus along the enabled buttons within, Home and End to the ends. */
export function rove(event: KeyboardEvent<HTMLElement>) {
  const step = { ArrowRight: 1, ArrowLeft: -1, Home: 0, End: 0 }[event.key]
  if (step === undefined) return
  const buttons = [
      ...event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)'),
    ],
    at = buttons.indexOf(document.activeElement as HTMLButtonElement)
  if (at < 0) return
  event.preventDefault()
  const next =
    event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? buttons.length - 1
        : (at + step + buttons.length) % buttons.length
  buttons[next]!.focus()
}

/**
 * A toolbar or a navigation bar: not glass itself, its buttons and groups each their own glass;
 * arrow keys move along them. On iOS what scrolls under it shows; on the Mac its items lie on a
 * band of its own, the page beneath all but hidden, as a window's toolbar is.
 */
export function Toolbar({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: ReactNode
}) {
  return (
    <div
      role="toolbar"
      aria-label={label}
      className={classes('meniscus-glass-toolbar', className)}
      data-platform={useContext(GlassPlatform)}
      onKeyDown={rove}
    >
      {children}
    </div>
  )
}

/**
 * A stepper: one capsule of the `control` glass, halved by a line; a half pressed lights, and at
 * its end a half is disabled, its content at 0.4.
 */
export function Stepper({
  label,
  value,
  min = -Infinity,
  max = Infinity,
  step = 1,
  disabled = false,
  onChange,
  role = 'control',
  material,
  className,
}: Surface & {
  label: string
  value: number
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  onChange(value: number): void
  className?: string
}) {
  return (
    <Glass
      role={role}
      material={material}
      ariaRole="group"
      aria-label={label}
      className={classes('meniscus-glass-stepper', className)}
    >
      <button
        type="button"
        aria-label="Decrease"
        disabled={disabled || value - step < min}
        onClick={() => onChange(value - step)}
      >
        <span className="meniscus-glass-content">−</span>
      </button>
      <span className="meniscus-glass-stepper-line" aria-hidden="true" />
      <button
        type="button"
        aria-label="Increase"
        disabled={disabled || value + step > max}
        onClick={() => onChange(value + step)}
      >
        <span className="meniscus-glass-content">+</span>
      </button>
    </Glass>
  )
}

/** A Dock, of the `dock` glass: a toolbar of the apps given; arrow keys move along them. */
export function Dock({
  label,
  role = 'dock',
  material,
  className,
  children,
}: Surface & { label: string; className?: string; children: ReactNode }) {
  return (
    <Glass
      role={role}
      material={material}
      ariaRole="toolbar"
      aria-label={label}
      className={classes('meniscus-glass-dock', className)}
      onKeyDown={rove}
    >
      {children}
    </Glass>
  )
}
