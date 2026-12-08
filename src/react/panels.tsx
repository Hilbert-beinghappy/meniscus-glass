import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type DialogHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { emerge, withdraw } from '../emerge.js'
import type { Role } from '../roles.js'
import { setRef, usePress } from './hooks.js'
import { classes, Scrim, type Surface } from './surfaces.js'
import { useGlass } from './use-glass.js'

/**
 * A pane that opens over the page (a sheet, a popover, a menu, an opened folder): `show` shows it
 * and puts the focus in it (a dialog's `showModal`, a popover's `showPopover`, which lay it in the
 * top layer), given what had the focus (its opener: the button that opened it), then its glass
 * grows out of that button (emerge); `close` shrinks it back (withdraw), `hide`s it, gives the
 * focus back to the opener if it was within, and calls `onClose`, once however often it is
 * called. Removed by its host while open, it shrinks back and gives the focus back the same way,
 * without `onClose`. With `outside`, a press anywhere but on it or its opener closes it (a press
 * on the opener is the opener's: a host that toggles closes it there).
 */
export function usePanel<T extends HTMLElement>({
  role,
  material,
  onClose,
  outside,
  show,
  hide,
}: Surface & {
  role: Role
  onClose(): void
  outside: boolean
  show(pane: T, opener: HTMLElement | null): void
  hide?(pane: T): void
}) {
  const opener = useRef<HTMLElement | null>(null),
    closed = useRef(false),
    latest = useRef(onClose)
  // Declared before its glass, so that it is copied before the glass is taken down.
  useLayoutEffect(
    () => () => {
      if (!closed.current) leave()
    },
    [],
  )
  const glass = useGlass<T>({ role, material })
  useLayoutEffect(() => {
    latest.current = onClose
  })
  // Reads only refs: the first one serves throughout.
  const leave = () => {
    closed.current = true
    const pane = glass.ref.current!,
      within = pane.contains(document.activeElement)
    withdraw(pane)
    hide?.(pane)
    if (within) opener.current?.focus()
  }
  const close = () => {
    if (closed.current) return
    leave()
    latest.current()
  }
  useLayoutEffect(() => {
    const pane = glass.ref.current!,
      active = document.activeElement as HTMLElement | null
    opener.current = active === document.body ? null : active
    show(pane, opener.current)
    emerge(pane)
    if (!outside) return
    const press = (event: PointerEvent) => {
      const target = event.target as Node
      if (!pane.contains(target) && !opener.current?.contains(target)) close()
    }
    document.addEventListener('pointerdown', press, true)
    return () => document.removeEventListener('pointerdown', press, true)
  }, [])
  return { glass, close }
}

export type PanelProps = Surface & {
  label: string
  onClose(): void
  className?: string
  style?: CSSProperties
  children: ReactNode
}

function Panel({
  label,
  onClose,
  modal,
  outside,
  role,
  material,
  className,
  style,
  children,
}: PanelProps & { role: Role; modal: boolean; outside: boolean }) {
  const { glass, close } = usePanel<HTMLDivElement>({
    role,
    material,
    onClose,
    outside,
    show: (pane) => pane.focus(),
  })
  return (
    <div
      ref={glass.ref}
      role="dialog"
      aria-modal={modal || undefined}
      aria-label={label}
      tabIndex={-1}
      className={classes('meniscus-glass-surface meniscus-glass-panel', className)}
      style={style}
      data-glass={glass.glass ? role : undefined}
      data-role={role}
      data-platform={glass.platform}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return
        event.preventDefault()
        close()
      }}
    >
      {children}
    </div>
  )
}

// The id a sheet's heading and description take, for the sheet to be named and described by.
const Heading = createContext('')

/**
 * A sheet: a native modal dialog of its role's glass (`sheet`, or `alert` for an alert; the Mac's
 * sheet is no glass but the window's face), shown with `showModal` once it is mounted: in the top
 * layer, the page behind it inert, the focus within it (on what has `autoFocus`, or the first thing
 * that takes it); Escape closes it. Its backdrop veils the page on the Mac and dims it on iOS, as
 * the platform's do (css/controls.css). Everything a <dialog> takes is passed on,
 * its ref included; it is sized by its content unless styled. Laid out in a SheetHeader, a
 * SheetBody and a SheetFooter, it is named by the header's heading (unless given `label`) and
 * described by its description, and only the body scrolls.
 */
export const Sheet = forwardRef<
  HTMLDialogElement,
  Omit<PanelProps, 'label'> & {
    label?: string
  } & Omit<DialogHTMLAttributes<HTMLDialogElement>, 'role' | 'open'>
>(function Sheet({ label, onClose, role = 'sheet', material, className, children, ...rest }, ref) {
  const id = useId()
  const { glass, close } = usePanel<HTMLDialogElement>({
    role,
    material,
    onClose,
    outside: false,
    show: (dialog) => dialog.showModal(),
    hide: (dialog) => dialog.close(),
  })
  return (
    <dialog
      aria-label={label}
      aria-labelledby={label === undefined ? `${id}-heading` : undefined}
      aria-describedby={`${id}-description`}
      {...rest}
      ref={(node) => {
        glass.ref.current = node
        setRef(ref, node)
      }}
      className={classes(
        'meniscus-glass-surface meniscus-glass-panel meniscus-glass-sheet',
        className,
      )}
      data-glass={glass.glass ? role : undefined}
      data-role={role}
      data-platform={glass.platform}
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      // Closed by the browser itself (Escape without a cancel event, a form of method "dialog").
      onClose={close}
    >
      <Heading value={id}>{children}</Heading>
    </dialog>
  )
})

/**
 * A sheet's header: its heading (which names the sheet) and a description under it (which
 * describes it), with what lies at its start and end (iOS's close and done buttons). On the Mac
 * the heading is at the start, as an alert's message is; on iOS it is centred between them, as
 * a navigation bar's title is. What a <header> takes is passed on, its ref included.
 */
export const SheetHeader = forwardRef<
  HTMLElement,
  HTMLAttributes<HTMLElement> & {
    heading: ReactNode
    description?: ReactNode
    start?: ReactNode
    end?: ReactNode
  }
>(function SheetHeader({ heading, description, start, end, className, ...rest }, ref) {
  const id = useContext(Heading)
  return (
    <header {...rest} ref={ref} className={classes('meniscus-glass-sheet-header', className)}>
      {start && <div className="meniscus-glass-sheet-start">{start}</div>}
      <div className="meniscus-glass-sheet-title">
        <h2 id={`${id}-heading`}>{heading}</h2>
        {description && <p id={`${id}-description`}>{description}</p>}
      </div>
      {end && <div className="meniscus-glass-sheet-end">{end}</div>}
    </header>
  )
})

/** A sheet's body: what scrolls between its header and footer. What a <div> takes is passed on. */
export const SheetBody = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function SheetBody({ className, ...rest }, ref) {
    return <div {...rest} ref={ref} className={classes('meniscus-glass-sheet-body', className)} />
  },
)

/**
 * A sheet's buttons, the main one last: on the Mac in a row at the end, the main one rightmost (a
 * button that does not fit goes to the next line); on iOS stacked across the sheet, the main one
 * on top. What a <footer> takes is passed on, its ref included.
 */
export const SheetFooter = forwardRef<HTMLElement, HTMLAttributes<HTMLElement>>(
  function SheetFooter({ className, ...rest }, ref) {
    return (
      <footer {...rest} ref={ref} className={classes('meniscus-glass-sheet-footer', className)} />
    )
  },
)

/** A popover: a dialog of the `menu` glass beside what opened it; a press outside closes it. */
export const Popover = ({ role = 'menu', ...props }: PanelProps) => (
  <Panel {...props} role={role} modal={false} outside />
)

/**
 * A home screen folder: a tile of the `folder` glass with its name under it; opened, a panel of
 * the `folder.open` glass grows out of the tile over the `scrim.folder` scrim, and Escape or a
 * press on the scrim closes it. The scrim and the panel cover the nearest positioned ancestor
 * (the screen): lay the folder in a cell that is not positioned itself.
 */
export function Folder({
  label,
  open,
  onOpenChange,
  preview,
  children,
  role = 'folder',
  material,
  className,
}: Surface & {
  label: string
  open: boolean
  onOpenChange(open: boolean): void
  /** What the tile shows: the first few apps, small. */
  preview: ReactNode
  children: ReactNode
  className?: string
}) {
  const tile = useGlass<HTMLButtonElement>({ role, material }),
    press = usePress<HTMLButtonElement>('compact')
  return (
    <div className={classes('meniscus-glass-folder', className)}>
      <button
        ref={(node) => {
          tile.ref.current = node
          press.current = node
        }}
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="meniscus-glass-surface meniscus-glass-folder-tile"
        data-glass={tile.glass ? role : undefined}
        data-role={role}
        data-platform={tile.platform}
        data-press
        onClick={() => onOpenChange(true)}
      >
        {preview}
      </button>
      <span className="meniscus-glass-folder-name" aria-hidden="true">
        {label}
      </span>
      <Scrim role="scrim.folder" open={open} />
      {open && (
        <Panel
          role="folder.open"
          modal
          outside
          label={label}
          onClose={() => onOpenChange(false)}
          className="meniscus-glass-folder-panel"
        >
          <h2>{label}</h2>
          <div className="meniscus-glass-folder-apps">{children}</div>
        </Panel>
      )}
    </div>
  )
}
