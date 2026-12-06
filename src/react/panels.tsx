import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { emerge, withdraw } from '../emerge.js'
import type { Role } from '../roles.js'
import { usePress } from './hooks.js'
import { classes, Scrim, type Surface } from './surfaces.js'
import { useGlass } from './use-glass.js'

/**
 * A pane that opens over the page (a sheet, a popover, a menu, an opened folder): its glass grows
 * out of the button that opened it (emerge), `focus` puts the focus in it, and `close` shrinks it
 * back (withdraw), returns the focus where it was and calls `onClose`; with `outside`, a press
 * anywhere else closes it too.
 */
export function usePanel<T extends HTMLElement>({
  role,
  material,
  onClose,
  outside,
  focus,
}: Surface & { role: Role; onClose(): void; outside: boolean; focus(pane: T): void }) {
  const glass = useGlass<T>({ role, material }),
    opener = useRef<Element | null>(null),
    latest = useRef(onClose)
  useLayoutEffect(() => {
    latest.current = onClose
  })
  // Reads only refs: the first one serves throughout.
  const close = () => {
    withdraw(glass.ref.current!)
    ;(opener.current as HTMLElement | null)?.focus?.()
    latest.current()
  }
  useLayoutEffect(() => {
    const pane = glass.ref.current!
    opener.current = document.activeElement
    emerge(pane)
    focus(pane)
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
    focus: (pane) => pane.focus(),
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

/** A sheet: a modal dialog of the `sheet` glass; Escape closes it. */
export const Sheet = ({ role = 'sheet', ...props }: PanelProps) => (
  <Panel {...props} role={role} modal outside={false} />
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
