import {
  createContext,
  Fragment,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react'
import { Magnifier } from './fields.js'
import { usePanel, type PanelProps } from './panels.js'
import { classes, Glass, type Surface } from './surfaces.js'

const Closing = createContext(() => {})
const items = (menu: HTMLElement) => [
  ...menu.querySelectorAll<HTMLElement>(
    ':is([role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"]):not([aria-disabled="true"])',
  ),
]

/**
 * A menu, a context menu or a popover's list, of the `menu` glass, opened as a panel is
 * (usePanel: it grows out of its button, a press outside closes it). Opened, its checked item has
 * the focus, or else its first enabled one; arrow keys move along the enabled items (past
 * headings, lines and disabled items) and wrap, Home and End go to the ends, Escape closes it.
 * What else a <div> takes is passed on.
 */
export function Menu({
  label,
  onClose,
  role = 'menu',
  material,
  className,
  children,
  ...rest
}: PanelProps & Omit<HTMLAttributes<HTMLDivElement>, 'role'>) {
  const { glass, close } = usePanel<HTMLDivElement>({
    role,
    material,
    onClose,
    outside: true,
    show: (menu) =>
      (menu.querySelector<HTMLElement>('[aria-checked="true"]') ?? items(menu)[0])?.focus(),
  })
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
      {...rest}
      ref={glass.ref}
      role="menu"
      aria-label={label}
      tabIndex={-1}
      className={classes('meniscus-glass-surface meniscus-glass-menu', className)}
      data-glass={glass.glass ? role : undefined}
      data-role={role}
      data-platform={glass.platform}
      onKeyDown={keys}
    >
      <Closing value={close}>{children}</Closing>
    </div>
  )
}

/** A check mark: a checked item's. */
const Check = () => (
  <svg className="meniscus-glass-check" viewBox="0 0 12 12" aria-hidden="true">
    <path
      d="M2.5 6.5l2.5 2.5 4.5-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/**
 * An item of a menu: the pointer over it or the keys on it fill it with the accent; chosen (a
 * click, Enter or Space) it calls `onSelect` and the menu closes. Disabled, it is at 0.4 and
 * cannot be chosen. With `type` it is a radio or a checkbox item, a check before it while
 * `checked`. It shows its icon, its text with `detail` under it, and its shortcut at its end.
 */
export function MenuItem({
  onSelect,
  disabled = false,
  type,
  checked = false,
  icon,
  detail,
  shortcut,
  className,
  children,
  ...rest
}: Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'onSelect'> & {
  onSelect(): void
  disabled?: boolean
  type?: 'radio' | 'checkbox'
  checked?: boolean
  icon?: ReactNode
  detail?: ReactNode
  shortcut?: string
}) {
  const close = useContext(Closing)
  return (
    <div
      {...rest}
      role={type ? `menuitem${type}` : 'menuitem'}
      aria-checked={type ? checked : undefined}
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      className={classes('meniscus-glass-menu-item', className)}
      data-checkable={type ? '' : undefined}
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
      {type && checked && <Check />}
      {icon}
      <span>
        {children}
        {detail && <small>{detail}</small>}
      </span>
      {shortcut && <kbd>{shortcut}</kbd>}
    </div>
  )
}

/** Items of a menu under a heading, which names them. */
export function MenuGroup({
  label,
  className,
  children,
  ...rest
}: Omit<HTMLAttributes<HTMLDivElement>, 'role'> & { label: ReactNode }) {
  const id = useId()
  return (
    <div
      {...rest}
      role="group"
      aria-labelledby={id}
      className={classes('meniscus-glass-menu-group', className)}
    >
      <div id={id} className="meniscus-glass-menu-heading">
        {label}
      </div>
      {children}
    </div>
  )
}

export const MenuSeparator = () => <div role="separator" className="meniscus-glass-menu-line" />

export interface PaletteResult {
  id: string
  label: ReactNode
  detail?: ReactNode
  icon?: ReactNode
  /** Its group's heading: results that follow one another in one group lie under it together. */
  group?: string
  shortcut?: string
}

/**
 * A command palette (Spotlight), of the `palette` glass: a search field drawn on the panel, no
 * glass of its own, over the results, in groups under their headings where they have them. The
 * first result is active; arrow keys move the active result (filled, scrolled into view) across
 * the groups and wrap; Enter (not while text is being composed) or a click chooses it, given the
 * event to read its modifier keys from; Escape calls `onClose`. No results shows `empty`. Modal,
 * it is a native modal dialog in the top layer, the focus going back where it was when it goes.
 * Its children lie under the results (a footer).
 */
export function Palette({
  label,
  placeholder,
  query,
  onQuery,
  results,
  onSelect,
  onClose,
  empty,
  modal = false,
  role = 'palette',
  material,
  className,
  children,
}: Surface & {
  label: string
  placeholder?: string
  query: string
  onQuery(query: string): void
  results: readonly PaletteResult[]
  onSelect(id: string, event: KeyboardEvent<HTMLInputElement> | MouseEvent<HTMLElement>): void
  onClose?(): void
  empty?: ReactNode
  modal?: boolean
  className?: string
  children?: ReactNode
}) {
  const id = useId(),
    list = useRef<HTMLDivElement>(null),
    [chosen, setChosen] = useState(0),
    active = Math.min(chosen, results.length - 1)
  const groups: { name?: string; results: [PaletteResult, number][] }[] = []
  results.forEach((result, index) => {
    const last = groups.at(-1)
    if (last && last.name === result.group) last.results.push([result, index])
    else groups.push({ name: result.group, results: [[result, index]] })
  })
  useLayoutEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active, results])
  useLayoutEffect(() => {
    if (!modal) return
    const opener = document.activeElement as HTMLElement | null
    list.current!.closest('dialog')!.showModal()
    return () => opener?.focus()
  }, [modal])
  const option = ([result, index]: [PaletteResult, number]) => (
    <div
      key={result.id}
      id={`${id}-${index}`}
      role="option"
      aria-selected={index === active}
      data-id={result.id}
      // The focus stays in the field.
      onPointerDown={(event) => event.preventDefault()}
      onPointerMove={() => setChosen(index)}
      onClick={(event) => onSelect(result.id, event)}
    >
      {result.icon}
      <span>{result.label}</span>
      {result.detail && <small>{result.detail}</small>}
      {result.shortcut && <kbd>{result.shortcut}</kbd>}
    </div>
  )
  return (
    <Glass
      as={modal ? 'dialog' : 'div'}
      role={role}
      material={material}
      ariaRole={modal ? undefined : 'dialog'}
      aria-label={label}
      className={classes('meniscus-glass-palette', className)}
      // A modal palette's Escape is its dialog's cancel: kept open, for onClose to close it.
      {...{
        onCancel: (event: SyntheticEvent) => {
          event.preventDefault()
          onClose?.()
        },
      }}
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
            if (event.nativeEvent.isComposing) return
            const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
            if (step !== undefined && results.length) {
              event.preventDefault()
              setChosen((active + step + results.length) % results.length)
            } else if (event.key === 'Enter' && active >= 0) onSelect(results[active]!.id, event)
            else if (event.key === 'Escape' && !modal) onClose?.()
          }}
        />
      </div>
      <div
        ref={list}
        role="listbox"
        id={`${id}-results`}
        aria-label={label}
        hidden={!results.length}
      >
        {groups.map((group, index) =>
          group.name === undefined ? (
            <Fragment key={index}>{group.results.map(option)}</Fragment>
          ) : (
            <div
              key={index}
              role="group"
              aria-labelledby={`${id}-group-${index}`}
              className="meniscus-glass-palette-group"
            >
              <div id={`${id}-group-${index}`} className="meniscus-glass-palette-heading">
                {group.name}
              </div>
              {group.results.map(option)}
            </div>
          ),
        )}
      </div>
      {!results.length && empty && (
        <p role="status" className="meniscus-glass-palette-empty">
          {empty}
        </p>
      )}
      {children}
    </Glass>
  )
}
