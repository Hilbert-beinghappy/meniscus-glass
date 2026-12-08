import {
  createContext,
  forwardRef,
  Fragment,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react'
import { emerge, withdraw } from '../emerge.js'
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
 * (usePanel: it grows out of its button, a press outside closes it). It is a popover in the top
 * layer, so no clipping or glass around its button hides the page from it, anchored to what
 * opened it (the popover's source: `position-anchor: auto`): below it, at least as wide, flipped
 * above near the window's bottom, following it as it moves; a host's own placement (`left`, `top`)
 * wins. Opened, its first enabled item has the focus, as the Mac's (filled only where the keys
 * opened it); arrow keys move along the enabled items (past headings, lines and disabled items)
 * and wrap, Home and End go to the ends, Escape closes it, Tab closes it and goes on from its
 * button. What else a <div> takes is passed on.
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
    show: (menu, opener) => {
      // Its source is its anchor (TypeScript's DOM does not know the option yet).
      ;(menu as { showPopover(options?: { source?: HTMLElement }): void }).showPopover(
        opener ? { source: opener } : undefined,
      )
      items(menu)[0]?.focus()
    },
    hide: (menu) => menu.hidePopover(),
  })
  const keys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      return close()
    }
    // The focus is back on the button before Tab moves it on.
    if (event.key === 'Tab') return close()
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
      popover="manual"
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
 * An item of a menu: the pointer over it or the keys moved to it fill it with the accent (a menu
 * opened by a click fills nothing until then, as the Mac's); chosen (a click, Enter or Space) it
 * calls `onSelect` and the menu closes. Disabled, it is at 0.4 and cannot be chosen. With `type`
 * it is a radio or a checkbox item, a check in the gutter before it while `checked`. It shows its
 * icon at its start at the icon's own size, its text with `detail` under it, and its shortcut at
 * its end.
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
      <span className="meniscus-glass-menu-text">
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

// Results come in batches; those from the first two are drawn at once.
const batch = 16,
  eager = 2 * batch

/*
 * A batch of results, laid out and painted only near the list's view (`content-visibility:
 * auto`, its size guessed from its rows until it has been drawn once). Each result is an option
 * from the start, so the keys reach any; its icon and shortcut are made only once the batch
 * comes within a view's height of being seen.
 */
function Batch({
  first,
  count,
  children,
}: {
  first: boolean
  count: number
  children(near: boolean): ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null),
    [near, setNear] = useState(first)
  useLayoutEffect(() => {
    if (near) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry!.isIntersecting) setNear(true)
      },
      { root: ref.current!.closest('[role="listbox"]'), rootMargin: '100% 0px' },
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [near])
  return (
    <div
      ref={ref}
      className="meniscus-glass-palette-batch"
      style={{ containIntrinsicBlockSize: `auto ${count * 36}px` }}
    >
      {children(near)}
    </div>
  )
}

export type PaletteProps = Surface &
  Omit<HTMLAttributes<HTMLElement>, 'role' | 'onSelect' | 'results' | 'children'> & {
    label: string
    placeholder?: string
    query: string
    onQuery(query: string): void
    results: readonly PaletteResult[]
    onSelect(id: string, event: KeyboardEvent<HTMLInputElement> | MouseEvent<HTMLElement>): void
    onClose?(): void
    empty?: ReactNode
    modal?: boolean
    /**
     * What the active result shows at its end, for the key that chooses it: Return (↩); not where
     * its own shortcut is the same.
     */
    hint?: ReactNode
    /** What its field takes besides its query: `readOnly`, `aria-*`, handlers, its ref. */
    input?: ComponentPropsWithRef<'input'>
    children?: ReactNode
  }

/**
 * A command palette (Spotlight), of the `palette` glass: a search field drawn on the panel, no
 * glass of its own, over the results, in groups under their headings where they have them. The
 * first result is active; arrow keys move the active result (filled, scrolled into view, `hint`
 * at its end) across the groups and wrap; Enter (not while text is being composed) or a click
 * chooses it, given the event to read its modifier keys from; Escape calls `onClose`. The active
 * result is kept by its id while the results change around it (more arriving above it); once it
 * is gone (one Enter chose and that failed and went), none is active and Enter chooses nothing
 * until the keys or the pointer choose another, or the query changes (the first again). No
 * results shows `empty`. It swells in as it
 * opens and shrinks away as it is removed, as a menu does. Modal, it is a native modal dialog in
 * the top layer, the focus going back where it was when it goes, and a press outside it calls
 * `onClose`. Its children lie under the results (a footer).
 *
 * Its field takes `input` (`readOnly` while busy, a description, its ref); the field's own
 * onKeyDown comes first, and a key it takes (preventDefault) is not the palette's; the Enter that
 * chooses is taken, so it does not reach what takes the focus next. Everything
 * else is its root's, its ref included. Hundreds of results open at once: far from the view they
 * are not laid out, and their icons and shortcuts are not made (Batch).
 */
export const Palette = forwardRef<HTMLElement, PaletteProps>(function Palette(
  {
    label,
    placeholder,
    query,
    onQuery,
    results,
    onSelect,
    onClose,
    empty,
    modal = false,
    hint = '↩',
    role = 'palette',
    material,
    className,
    input: field = {},
    children,
    ...rest
  },
  ref,
) {
  const id = useId(),
    list = useRef<HTMLDivElement>(null),
    [chosen, setChosen] = useState<string>(),
    // Until one is chosen, the first; one chosen and gone, none.
    active =
      chosen === undefined
        ? Math.min(0, results.length - 1)
        : results.findIndex((result) => result.id === chosen)
  const groups: { name?: string; results: [PaletteResult, number][] }[] = []
  results.forEach((result, index) => {
    const last = groups.at(-1)
    if (last && last.name === result.group) last.results.push([result, index])
    else groups.push({ name: result.group, results: [[result, index]] })
  })
  useLayoutEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active, results])
  // Shown, it swells in and takes the focus from what opened it; removed, a copy of its glass
  // shrinks away (emerge.ts).
  useLayoutEffect(() => {
    const pane = list.current!.parentElement!,
      opener = document.activeElement as HTMLElement | null
    if (modal) (pane as HTMLDialogElement).showModal()
    pane.querySelector('input')!.focus()
    emerge(pane)
    return () => {
      withdraw(pane)
      if (!modal) return
      // While it is modal, all else is inert: the focus goes back once it is closed.
      ;(pane as HTMLDialogElement).close()
      opener?.focus()
    }
  }, [modal])
  const option = ([result, index]: [PaletteResult, number], near: boolean) => (
    <div
      key={result.id}
      id={`${id}-${index}`}
      role="option"
      aria-selected={index === active}
      data-id={result.id}
      // The focus stays in the field.
      onPointerDown={(event) => event.preventDefault()}
      onPointerMove={() => setChosen(result.id)}
      onClick={(event) => onSelect(result.id, event)}
    >
      {near && result.icon}
      <span>{result.label}</span>
      {result.detail && <small>{result.detail}</small>}
      {near && result.shortcut && <kbd>{result.shortcut}</kbd>}
      {index === active && result.shortcut !== hint && (
        <kbd className="meniscus-glass-palette-hint" aria-hidden="true">
          {hint}
        </kbd>
      )}
    </div>
  )
  const batches = (rows: [PaletteResult, number][]) =>
    Array.from({ length: Math.ceil(rows.length / batch) }, (_, k) => {
      const some = rows.slice(k * batch, (k + 1) * batch)
      return (
        <Batch key={some[0]![0].id} first={some[0]![1] < eager} count={some.length}>
          {(near) => some.map((row) => option(row, near))}
        </Batch>
      )
    })
  return (
    <Glass
      {...rest}
      ref={ref}
      as={modal ? 'dialog' : 'div'}
      role={role}
      material={material}
      ariaRole={modal ? undefined : 'dialog'}
      aria-label={label}
      className={classes('meniscus-glass-palette', className)}
      onClick={(event) => {
        rest.onClick?.(event)
        // A press on a modal palette's backdrop is on the dialog, outside its box.
        const box = event.currentTarget.getBoundingClientRect()
        if (
          modal &&
          event.target === event.currentTarget &&
          (event.clientX < box.left ||
            event.clientX > box.right ||
            event.clientY < box.top ||
            event.clientY > box.bottom)
        )
          onClose?.()
      }}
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
          placeholder={placeholder}
          {...field}
          value={query}
          onChange={(event) => {
            field.onChange?.(event)
            setChosen(undefined)
            onQuery(event.target.value)
          }}
          onKeyDown={(event) => {
            field.onKeyDown?.(event)
            // Text being composed: Chromium marks some input methods' keys only as keyCode 229.
            if (
              event.defaultPrevented ||
              event.nativeEvent.isComposing ||
              event.nativeEvent.keyCode === 229
            )
              return
            const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
            if (step !== undefined && results.length) {
              event.preventDefault()
              const next =
                active < 0
                  ? step > 0
                    ? 0
                    : results.length - 1
                  : (active + step + results.length) % results.length
              setChosen(results[next]!.id)
            } else if (event.key === 'Enter' && active >= 0) {
              // Taken here: the same key does not go on to what takes the focus next. The result
              // is chosen: gone (it failed to open and went), it hands the next Enter to none.
              event.preventDefault()
              setChosen(results[active]!.id)
              onSelect(results[active]!.id, event)
            } else if (event.key === 'Escape' && !modal) onClose?.()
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
            <Fragment key={index}>{batches(group.results)}</Fragment>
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
              {batches(group.results)}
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
})
