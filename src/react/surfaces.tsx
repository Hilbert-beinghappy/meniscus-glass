import {
  cloneElement,
  createElement,
  forwardRef,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type AriaRole,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import type { Material } from '../material.js'
import type { MaterialId } from '../materials.js'
import { capturePointer, swallowDragClick } from '../pointer.js'
import type { Role } from '../roles.js'
import { springs, type Spring } from '../spring.js'
import { setRef, useSprings } from './hooks.js'
import { useLook } from './platform.js'
import { useGlass } from './use-glass.js'

/** What a surface is for, and the material that draws it instead of the role's, if any. */
export interface Surface {
  role?: Role
  material?: MaterialId | Material
}
export type GlassProps = Omit<HTMLAttributes<HTMLElement>, 'role'> &
  Surface & {
    /** The element drawn: a `div` unless named. */
    as?: keyof HTMLElementTagNameMap
    /** Its ARIA role (`role` is the glass's). */
    ariaRole?: AriaRole
  }

export const classes = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

/**
 * A piece of glass: the element named (`as`), drawn in the material its platform gives `role`
 * (a card's unless named), or `material`. Where the platform has no glass for the role it is a
 * plain element. Glass inside it would see nothing behind it: lay glass over glass as siblings.
 * Its ref is the element.
 */
export const Glass = forwardRef<HTMLElement, GlassProps>(function Glass(
  { as = 'div', role = 'card', material, ariaRole, className, children, ...rest },
  ref,
) {
  const glass = useGlass<HTMLElement>({ role, material })
  return createElement(
    as,
    {
      ...rest,
      ref: (node: HTMLElement | null) => {
        glass.ref.current = node
        setRef(ref, node)
      },
      role: ariaRole,
      className: classes('meniscus-glass-surface', className),
      'data-glass': glass.glass ? role : undefined,
      'data-role': role,
      'data-platform': glass.platform,
    },
    children,
  )
})

// The rows of a sidebar that are shown and enabled, in order.
const rows = (sidebar: HTMLElement) =>
  [
    ...sidebar.querySelectorAll<HTMLButtonElement>('.meniscus-glass-sidebar-item:not(:disabled)'),
  ].filter((row) => row.checkVisibility())

/**
 * A sidebar, of the `sidebar` glass: a navigation landmark of rows, in groups or not. The arrow
 * keys move along the rows shown (Up and Down, Home and End) and choose the row they reach (its
 * onClick), as the Mac's sidebar selects as its selection moves; each row is also a stop of the
 * Tab key, as links are. On Windows and Linux (the root's `data-platform`) it is not glass: it
 * lies flush with the window, parted by a hairline, and floating it is opaque.
 *
 * Its selected row is the Mac's accent under white text, or, in iOS's look (GlassLooks), on a
 * neutral fill under the text as it is.
 *
 * Closed (`open` false) it is inert and not shown. Floating (`overlay`: a narrow window's) it lies
 * over the content, of the thick tier on the Mac, with a shadow; while it is open, a press anywhere
 * else, Escape within it or a row chosen by a press calls `onOpenChange(false)` (the arrow keys
 * keep it open). Its toggle is what names it by `aria-controls` (its id): a press there is the
 * toggle's, and Escape gives the focus back to it. When to float, how wide it is (a Splitter
 * beside it) and how it moves are its host's. Its ref is the <nav>.
 */
export const Sidebar = forwardRef<
  HTMLElement,
  GlassProps & {
    label: string
    open?: boolean
    overlay?: boolean
    onOpenChange?(open: boolean): void
  }
>(function Sidebar(
  {
    label,
    role = 'sidebar',
    open = true,
    overlay = false,
    onOpenChange,
    id,
    className,
    onKeyDown,
    onClick,
    ...rest
  },
  ref,
) {
  const own = useId(),
    name = id ?? own,
    { look } = useLook('sidebar'),
    pane = useRef<HTMLElement>(null),
    latest = useRef(onOpenChange),
    stepping = useRef(false)
  useLayoutEffect(() => {
    latest.current = onOpenChange
    pane.current!.inert = !open
  })
  const toggle = () => document.querySelector<HTMLElement>(`[aria-controls~="${CSS.escape(name)}"]`)
  const floating = overlay && open
  useEffect(() => {
    if (!floating) return
    const press = (event: PointerEvent) => {
      const target = event.target as Node
      if (!pane.current!.contains(target) && !toggle()?.contains(target)) latest.current?.(false)
    }
    document.addEventListener('pointerdown', press, true)
    return () => document.removeEventListener('pointerdown', press, true)
  }, [floating, name])
  const keys = (event: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    if (floating && event.key === 'Escape') {
      event.preventDefault()
      onOpenChange?.(false)
      toggle()?.focus()
      return
    }
    const step = { ArrowDown: 1, ArrowUp: -1, Home: 0, End: 0 }[event.key]
    if (step === undefined) return
    const all = rows(event.currentTarget),
      at = all.indexOf(document.activeElement as HTMLButtonElement)
    if (at < 0) return
    event.preventDefault()
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? all.length - 1
          : (at + step + all.length) % all.length
    all[next]!.focus()
    // Chosen as the selection moves; a floating sidebar stays open for the next step.
    stepping.current = true
    all[next]!.click()
    stepping.current = false
  }
  return (
    <Glass
      as="nav"
      role={role}
      aria-label={label}
      id={name}
      className={classes('meniscus-glass-sidebar', className)}
      data-open={open}
      data-overlay={overlay || undefined}
      data-look={look}
      onKeyDown={keys}
      onClick={(event) => {
        onClick?.(event)
        if (
          floating &&
          !stepping.current &&
          (event.target as Element).closest('.meniscus-glass-sidebar-item')
        )
          onOpenChange?.(false)
      }}
      {...rest}
      ref={(node) => {
        pane.current = node
        setRef(ref, node)
      }}
    />
  )
})

/**
 * What resizes a pane beside it: a vertical separator that takes the focus, its value the pane's
 * width (`aria-valuenow`, between `min` and `max`). Dragged, the pane follows the pointer; the
 * arrow keys step it by `step` (4), Home and End go to the bounds, a double click calls
 * `onReset`. It lies on the pane's `edge` (its right unless said): dragged away from the pane,
 * the pane grows. It takes no room between the panes. What a <div> takes is passed on (its name
 * is its `aria-label`), its ref included.
 */
export const Splitter = forwardRef<
  HTMLDivElement,
  Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> & {
    value: number
    min: number
    max: number
    onChange(value: number): void
    onReset?(): void
    edge?: 'left' | 'right'
    step?: number
  }
>(function Splitter(
  { value, min, max, onChange, onReset, edge = 'right', step = 4, className, ...rest },
  ref,
) {
  const away = edge === 'right' ? 1 : -1
  const set = (next: number) => onChange(Math.min(max, Math.max(min, next)))
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      tabIndex={0}
      {...rest}
      ref={ref}
      className={classes('meniscus-glass-splitter', className)}
      data-edge={edge}
      onPointerDown={(event) => {
        rest.onPointerDown?.(event)
        if (event.button !== 0) return
        const start = event.clientX,
          from = value
        capturePointer(
          event.currentTarget,
          event.nativeEvent,
          (move) => set(from + (move.clientX - start) * away),
          () => {},
        )
      }}
      onKeyDown={(event) => {
        rest.onKeyDown?.(event)
        const next = {
          ArrowRight: value + step * away,
          ArrowLeft: value - step * away,
          Home: min,
          End: max,
        }[event.key]
        if (next === undefined) return
        event.preventDefault()
        set(next)
      }}
      onDoubleClick={(event) => {
        rest.onDoubleClick?.(event)
        onReset?.()
      }}
    />
  )
})

/**
 * A group of a sidebar's rows under its heading, which names it. Collapsible, the heading is a
 * button that shows and hides the rows (`aria-expanded`), open at first unless `defaultOpen` is
 * false.
 */
export function SidebarGroup({
  label,
  collapsible = false,
  defaultOpen = true,
  className,
  children,
  ...rest
}: Omit<HTMLAttributes<HTMLDivElement>, 'role'> & {
  label: ReactNode
  collapsible?: boolean
  defaultOpen?: boolean
}) {
  const id = useId(),
    [open, setOpen] = useState(defaultOpen)
  return (
    <div
      role="group"
      aria-labelledby={id}
      className={classes('meniscus-glass-sidebar-group', className)}
      {...rest}
    >
      {collapsible ? (
        <button
          type="button"
          id={id}
          className="meniscus-glass-sidebar-heading"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {label}
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      ) : (
        <div id={id} className="meniscus-glass-sidebar-heading">
          {label}
        </div>
      )}
      <div className="meniscus-glass-sidebar-rows" hidden={!open}>
        {children}
      </div>
    </div>
  )
}

/**
 * A row of a sidebar, a button: the selected one is the current page, laid on a fill. Everything
 * a <button> takes is passed on, its ref included.
 */
export const SidebarItem = forwardRef<
  HTMLButtonElement,
  ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean; icon?: ReactNode }
>(function SidebarItem({ selected = false, icon, className, children, ...rest }, ref) {
  return (
    <button
      type="button"
      {...rest}
      ref={ref}
      className={classes('meniscus-glass-sidebar-item', className)}
      aria-current={selected ? 'page' : undefined}
    >
      {icon}
      <span>{children}</span>
    </button>
  )
})

/** A card, a widget of glass, a live activity: the `card` glass (`card.flat` under a header). */
export const Card = ({ className, ...props }: GlassProps) => (
  <Glass {...props} className={classes('meniscus-glass-card', className)} />
)

/**
 * A notification, of the `notification` glass (on the Mac the banner, with its hairline or shadow
 * outside): an article named by its title, with an icon, the time and a body.
 */
export function Notification({
  title,
  body,
  time,
  icon,
  role = 'notification',
  material,
  className,
}: Surface & {
  title: string
  body?: ReactNode
  time?: string
  icon?: ReactNode
  className?: string
}) {
  const id = useId()
  return (
    <Glass
      as="article"
      role={role}
      material={material}
      aria-labelledby={id}
      className={classes('meniscus-glass-notification', className)}
    >
      {icon && <span className="meniscus-glass-notification-icon">{icon}</span>}
      <div>
        <header>
          <strong id={id}>{title}</strong>
          {time && <time>{time}</time>}
        </header>
        {body && <p>{body}</p>}
      </div>
    </Glass>
  )
}

/**
 * A scrim: a whole surface laid under a modal (Notification Center, Control Center, an opened
 * folder, the dark home screen's wallpaper), neither bent nor lit. It comes and goes on the
 * `scrim` spring (its opacity), taking no presses from the moment it is closed and not shown once
 * it has gone. Glass laid over it must be its sibling. On the Mac there are none: it is a plain,
 * clear element.
 */
export function Scrim({
  role = 'scrim.notifications',
  material,
  open,
  className,
  ...rest
}: Surface & { open: boolean } & Omit<HTMLAttributes<HTMLDivElement>, 'role'>) {
  const glass = useGlass<HTMLDivElement>({ role, material })
  const paint = ({ shown }: { shown: Spring }) => {
    const scrim = glass.ref.current!
    scrim.style.opacity = String(shown.value)
    scrim.style.visibility = shown.value ? '' : 'hidden'
  }
  const { values, wake } = useSprings({ shown: open ? 1 : 0 }, paint)
  useLayoutEffect(() => {
    values.shown.aim(open ? 1 : 0, springs.scrim)
    paint(values)
    wake()
  }, [open])
  return (
    <div
      {...rest}
      ref={glass.ref}
      aria-hidden="true"
      className={classes('meniscus-glass-surface meniscus-glass-scrim', className)}
      data-open={open}
      data-glass={glass.glass ? role : undefined}
      data-role={role}
      data-platform={glass.platform}
    />
  )
}

/** A small capsule over a wallpaper (the home screen's Search): the `pill` glass. */
export const Pill = ({ role = 'pill', className, ...props }: GlassProps) => (
  <Glass {...props} role={role} className={classes('meniscus-glass-pill', className)} />
)

/** The home screen's page dots on a pill; the current page's dot is brighter. */
export function PageDots({
  count,
  current,
  label,
  role = 'pill',
  material,
  className,
}: Surface & {
  count: number
  current: number
  /** What it says, as "Page 2 of 4". */
  label: string
  className?: string
}) {
  return (
    <Glass
      role={role}
      material={material}
      ariaRole="img"
      aria-label={label}
      className={classes('meniscus-glass-pill meniscus-glass-dots', className)}
    >
      {Array.from({ length: count }, (_, index) => (
        <span key={index} aria-current={index === current || undefined} />
      ))}
    </Glass>
  )
}

/**
 * A tooltip on the `pill` glass (on the Mac the Dock's tooltip, a menu's glass): shown while the
 * pointer is over its trigger or the trigger has the focus, gone on Escape; it describes the
 * trigger. Long text wraps, up to 280pt wide: a capsule on one line, a rounded box on more.
 */
export function Tooltip({
  text,
  children,
  role = 'pill',
  material,
}: Surface & {
  text: ReactNode
  children: ReactElement<{ 'aria-describedby'?: string }>
}) {
  const id = useId(),
    [shown, setShown] = useState(false)
  const show = () => setShown(true),
    hide = () => setShown(false)
  return (
    <span
      className="meniscus-glass-tooltip-anchor"
      onPointerEnter={show}
      onPointerLeave={hide}
      onFocus={show}
      onBlur={hide}
      onKeyDown={(event) => {
        if (event.key === 'Escape') hide()
      }}
    >
      {cloneElement(children, { 'aria-describedby': id })}
      <Glass
        role={role}
        material={material}
        ariaRole="tooltip"
        id={id}
        hidden={!shown}
        className="meniscus-glass-pill meniscus-glass-tooltip"
      >
        {text}
      </Glass>
    </span>
  )
}

/*
 * The lock screen pushed up to unlock (iOS 26): a sheet that follows the finger up, and while it
 * is up, the `lock.sheet` glass (a wide bevel, its colours parted at rest) bending what it carries
 * at its edge; let go past a third of its height it leaves and `onUnlock` is called, before that
 * it comes back. Up or Enter unlocks it from the keyboard. What it carries (the clock, the
 * notifications) lies over its glass; give it the lock screen's picture as its background. On
 * the Mac there is no such glass and it only moves.
 */
export function LockSheet({
  label,
  onUnlock,
  role = 'lock.sheet',
  material,
  className,
  children,
}: Surface & {
  label: string
  onUnlock(): void
  className?: string
  children?: ReactNode
}) {
  const glass = useGlass<HTMLSpanElement>({ role, material, dynamic: true }),
    leaving = useRef(false),
    latest = useRef(onUnlock)
  useLayoutEffect(() => {
    latest.current = onUnlock
  })
  const { values, wake } = useSprings({ y: 0 }, (s) => {
    const sheet = glass.ref.current?.parentElement
    if (!sheet) return
    const y = s.y.value
    sheet.style.translate = y ? `0 ${y}px` : ''
    // Glass within its first 24pt up (inferred), quiet again at rest.
    glass.setStrength(Math.min(1, -y / 24))
    if (leaving.current && s.y.settled) {
      leaving.current = false
      latest.current()
    }
  })
  const leave = (height: number) => {
    leaving.current = true
    values.y.aim(-height, springs.withdraw)
    wake()
  }
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={classes('meniscus-glass-locksheet', className)}
      data-platform={glass.platform}
      onKeyDown={(event) => {
        if (event.key !== 'ArrowUp' && event.key !== 'Enter') return
        event.preventDefault()
        leave(event.currentTarget.offsetHeight)
      }}
      onPointerDown={(event) => {
        if (event.button !== 0 || !event.isPrimary || leaving.current) return
        const start = event.clientY,
          height = event.currentTarget.offsetHeight
        capturePointer(
          event.currentTarget,
          event.nativeEvent,
          (move) => {
            values.y.snap(Math.min(0, move.clientY - start))
            wake()
          },
          () => {
            if (values.y.value < -3) swallowDragClick()
            if (-values.y.value > height / 3) leave(height)
            else {
              values.y.aim(0, springs.settle)
              wake()
            }
          },
        )
      }}
    >
      <span
        ref={glass.ref}
        className="meniscus-glass-locksheet-glass"
        data-glass={glass.glass ? role : undefined}
        data-role={role}
        aria-hidden="true"
      />
      {children}
    </div>
  )
}
