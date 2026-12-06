import {
  createContext,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { emerge, withdraw } from '../emerge.js'
import { Magnifier } from './fields.js'
import { classes, Glass, type Surface } from './surfaces.js'
import { useGlass } from './use-glass.js'

const Closing = createContext(() => {})
const items = (menu: HTMLElement) => [
  ...menu.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])'),
]

/**
 * A menu, a context menu or a popover's list, of the `menu` glass; it grows out of the button
 * that opened it (emerge) and shrinks back when it closes itself. Opened, its first enabled item
 * has the focus; arrow keys move along the enabled items and wrap, Home and End go to the ends,
 * Escape or a press outside closes it, and focus returns where it was.
 */
export function Menu({
  label,
  onClose,
  role = 'menu',
  material,
  className,
  style,
  children,
}: Surface & {
  label: string
  onClose(): void
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  const glass = useGlass<HTMLDivElement>({ role, material }),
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
    const menu = glass.ref.current!
    opener.current = document.activeElement
    emerge(menu)
    items(menu)[0]?.focus()
    const outside = (event: PointerEvent) => {
      if (!menu.contains(event.target as Node)) close()
    }
    document.addEventListener('pointerdown', outside, true)
    return () => document.removeEventListener('pointerdown', outside, true)
  }, [])
  const keys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      return close()
    }
    const step = { ArrowDown: 1, ArrowUp: -1, Home: 0, End: 0 }[event.key]
    if (step === undefined) return
    event.preventDefault()
    const all = items(event.currentTarget),
      at = all.indexOf(document.activeElement as HTMLElement)
    const next =
      event.key === 'Home' || (at < 0 && step > 0)
        ? 0
        : event.key === 'End' || at < 0
          ? all.length - 1
          : (at + step + all.length) % all.length
    all[next]?.focus()
  }
  return (
    <div
      ref={glass.ref}
      role="menu"
      aria-label={label}
      tabIndex={-1}
      className={classes('meniscus-glass-surface meniscus-glass-menu', className)}
      style={style}
      data-glass={glass.glass ? role : undefined}
      data-role={role}
      data-platform={glass.platform}
      onKeyDown={keys}
    >
      <Closing value={close}>{children}</Closing>
    </div>
  )
}

/**
 * An item of a menu: the pointer over it or the keys on it fill it with the accent; chosen (a
 * click, Enter or Space) it calls `onSelect` and the menu closes. Disabled, it is at 0.4 and
 * cannot be chosen.
 */
export function MenuItem({
  onSelect,
  disabled = false,
  shortcut,
  children,
}: {
  onSelect(): void
  disabled?: boolean
  shortcut?: string
  children: ReactNode
}) {
  const close = useContext(Closing)
  return (
    <div
      role="menuitem"
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      className="meniscus-glass-menu-item"
      // The focus is the menu's to move: a press does not take it.
      onPointerDown={(event) => event.preventDefault()}
      onPointerMove={(event) => {
        if (!disabled && document.activeElement !== event.currentTarget) event.currentTarget.focus()
      }}
      onClick={() => {
        if (disabled) return
        onSelect()
        close()
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        event.currentTarget.click()
      }}
    >
      <span>{children}</span>
      {shortcut && <kbd>{shortcut}</kbd>}
    </div>
  )
}

export const MenuSeparator = () => <div role="separator" className="meniscus-glass-menu-line" />

export interface PaletteResult {
  id: string
  label: string
  detail?: string
  icon?: ReactNode
}

/**
 * A command palette (Spotlight), of the `palette` glass: a search field drawn on the panel, no
 * glass of its own, over the results. The first result is active; arrow keys move the active
 * result (filled), Enter or a click chooses it, Escape calls `onClose`.
 */
export function Palette({
  label,
  placeholder,
  query,
  onQuery,
  results,
  onSelect,
  onClose,
  role = 'palette',
  material,
  className,
}: Surface & {
  label: string
  placeholder?: string
  query: string
  onQuery(query: string): void
  results: readonly PaletteResult[]
  onSelect(id: string): void
  onClose?(): void
  className?: string
}) {
  const id = useId(),
    [chosen, setChosen] = useState(0),
    active = Math.min(chosen, results.length - 1)
  return (
    <Glass
      role={role}
      material={material}
      ariaRole="dialog"
      aria-label={label}
      className={classes('meniscus-glass-palette', className)}
    >
      <div className="meniscus-glass-palette-search">
        <Magnifier />
        <input
          role="combobox"
          aria-label={label}
          aria-expanded={results.length > 0}
          aria-controls={`${id}-results`}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${id}-${active}` : undefined}
          value={query}
          placeholder={placeholder}
          autoFocus
          onChange={(event) => {
            setChosen(0)
            onQuery(event.target.value)
          }}
          onKeyDown={(event) => {
            const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
            if (step !== undefined && results.length) {
              event.preventDefault()
              setChosen((active + step + results.length) % results.length)
            } else if (event.key === 'Enter' && active >= 0) onSelect(results[active]!.id)
            else if (event.key === 'Escape') onClose?.()
          }}
        />
      </div>
      {results.length > 0 && (
        <ul role="listbox" id={`${id}-results`} aria-label={label}>
          {results.map((result, index) => (
            <li
              key={result.id}
              id={`${id}-${index}`}
              role="option"
              aria-selected={index === active}
              onPointerMove={() => setChosen(index)}
              onClick={() => onSelect(result.id)}
            >
              {result.icon}
              <span>{result.label}</span>
              {result.detail && <small>{result.detail}</small>}
            </li>
          ))}
        </ul>
      )}
    </Glass>
  )
}
