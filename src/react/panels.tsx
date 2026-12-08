import {
  forwardRef,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type DialogHTMLAttributes,
  type ReactNode,
} from 'react'
import { emerge, withdraw } from '../emerge.js'
import type { Role } from '../roles.js'
import { setRef, usePress } from './hooks.js'
import { classes, Scrim, type Surface } from './surfaces.js'
import { useGlass } from './use-glass.js'

/**
 * A pane that opens over the page (a sheet, a popover, a menu, an opened folder): `show` shows it
 * and puts the focus in it (a dialog's `showModal`, which lays it in the top layer), then its
 * glass grows out of the button that opened it (emerge); `close` shrinks it back (withdraw),
 * `hide`s it (a dialog's `close`, which lets the page behind take the focus again), returns the
 * focus where it was and calls `onClose`, once however often it is called. With `outside`, a
 * press anywhere else closes it too.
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
  show(pane: T): void
  hide?(pane: T): void
}) {
  const glass = useGlass<T>({ role, material }),
    opener = useRef<Element | null>(null),
    closed = useRef(false),
    latest = useRef(onClose)
  useLayoutEffect(() => {
    latest.current = onClose
  })
  // Reads only refs: the first one serves throughout.
  const close = () => {
    if (closed.current) return
    closed.current = true
    withdraw(glass.ref.current!)
    hide?.(glass.ref.current!)
    ;(opener.current as HTMLElement | null)?.focus?.()
    latest.current()
  }
  useLayoutEffect(() => {
    const pane = glass.ref.current!
    opener.current = document.activeElement
    show(pane)
    emerge(pane)
    if (!outside) return
    const press = (event: PointerEvent) => {
      if (!pane.contains(event.target as Node)) close()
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

/**
 * A sheet: a native modal dialog of the `sheet` glass, shown with `showModal` once it is mounted:
 * in the top layer, the page behind it inert, the focus within it (on what has `autoFocus`, or
 * the first thing that takes it); Escape closes it. Its backdrop is clear (style
 * `.meniscus-glass-sheet::backdrop` to dim the page). Everything a <dialog> takes is passed on,
 * its ref included; it is sized by its content unless styled.
 */
export const Sheet = forwardRef<
  HTMLDialogElement,
  PanelProps & Omit<DialogHTMLAttributes<HTMLDialogElement>, 'role' | 'open'>
>(function Sheet({ label, onClose, role = 'sheet', material, className, children, ...rest }, ref) {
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
      {children}
    </dialog>
  )
})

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
