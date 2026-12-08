import {
  createContext,
  forwardRef,
  useContext,
  useId,
  type DetailsHTMLAttributes,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react'
import { GlassPlatform } from './platform.js'
import { classes } from './surfaces.js'

/*
 * What a settings page is made of besides its controls of glass. None of it is glass: a
 * checkbox is a filled box, a disclosure a line of text, a group of settings a quiet fill (the
 * Mac's System Settings and iOS's grouped lists are opaque), a banner a tint of its tone. Each
 * marks its platform (`data-platform`), and its sizes follow it in controls.css.
 */

/**
 * A checkbox: a native <input type="checkbox"> and its text, a label, so that a press on the text
 * toggles it. Checked, it is filled with the accent and ticked in white; disabled, it and its text
 * are at 0.4. `className` and `style` are its label's; everything else is the input's, its ref
 * included.
 */
export const Checkbox = forwardRef<
  HTMLInputElement,
  Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>
>(function Checkbox({ className, style, children, ...input }, ref) {
  const platform = useContext(GlassPlatform)
  return (
    <label
      className={classes('meniscus-glass-checkbox', className)}
      style={style}
      data-platform={platform}
    >
      <input {...input} ref={ref} type="checkbox" />
      {children !== undefined && <span>{children}</span>}
    </label>
  )
})

/**
 * A disclosure: a native <details> whose `summary`, after a chevron that turns as it opens, shows
 * and hides what it holds (a click, Enter or Space). What a <details> takes is passed on (`open`,
 * `onToggle`, `name`), its ref included.
 */
export const Disclosure = forwardRef<
  HTMLDetailsElement,
  DetailsHTMLAttributes<HTMLDetailsElement> & { summary: ReactNode }
>(function Disclosure({ summary, className, children, ...rest }, ref) {
  const platform = useContext(GlassPlatform)
  return (
    <details
      {...rest}
      ref={ref}
      className={classes('meniscus-glass-disclosure', className)}
      data-platform={platform}
    >
      <summary>
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 2.5 6 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        {summary}
      </summary>
      {children}
    </details>
  )
})

/**
 * Whether what lies below is in a group of settings: the controls there are a form's, as SwiftUI's
 * grouped Form draws them (the Mac's switch its small one: react/controls.tsx).
 */
export const InSettings = createContext(false)

/**
 * A group of settings (the Mac's System Settings, iOS's grouped list): a region named by its
 * heading, its description under it, then its rows on one rounded fill, a line between each two;
 * in `danger` (what cannot be undone: logging out, deleting), that fill's edge in the destructive
 * colour. The controls in its rows are a form's (on the Mac a small switch, a pop-up button with
 * no box). What a <section> takes is passed on, its ref included.
 */
export const SettingsGroup = forwardRef<
  HTMLElement,
  HTMLAttributes<HTMLElement> & { heading?: ReactNode; description?: ReactNode; danger?: boolean }
>(function SettingsGroup(
  { heading, description, danger = false, className, children, ...rest },
  ref,
) {
  const id = useId(),
    platform = useContext(GlassPlatform)
  return (
    <section
      aria-labelledby={heading === undefined ? undefined : id}
      {...rest}
      ref={ref}
      className={classes('meniscus-glass-settings', className)}
      data-platform={platform}
      data-danger={danger || undefined}
    >
      {heading !== undefined && <h3 id={id}>{heading}</h3>}
      {description !== undefined && <p>{description}</p>}
      <div className="meniscus-glass-settings-rows">
        <InSettings value>{children}</InSettings>
      </div>
    </section>
  )
})

/**
 * A setting: its label, and a description under it, at the start; its control (or controls) at
 * the end, on the label's line while there is room, below it when not. A group named by its label
 * and described by its description. What a <div> takes is passed on, its ref included.
 */
export const SettingsRow = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement> & { label: ReactNode; description?: ReactNode }
>(function SettingsRow({ label, description, className, children, ...rest }, ref) {
  const id = useId()
  return (
    <div
      role="group"
      aria-labelledby={`${id}-label`}
      aria-describedby={description === undefined ? undefined : `${id}-description`}
      {...rest}
      ref={ref}
      className={classes('meniscus-glass-settings-row', className)}
    >
      <div className="meniscus-glass-settings-label">
        <span id={`${id}-label`}>{label}</span>
        {description !== undefined && <small id={`${id}-description`}>{description}</small>}
      </div>
      <div className="meniscus-glass-settings-control">{children}</div>
    </div>
  )
})

/**
 * A banner within a page (offline, a pending change): a status, its icon, text and an action in
 * its tone (`--banner-tone`, the accent unless set) over a tint of it. What a <div> takes is
 * passed on (`role="alert"` for one that must interrupt), its ref included.
 */
export const Banner = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement> & { icon?: ReactNode; action?: ReactNode }
>(function Banner({ icon, action, className, children, ...rest }, ref) {
  const platform = useContext(GlassPlatform)
  return (
    <div
      role="status"
      {...rest}
      ref={ref}
      className={classes('meniscus-glass-banner', className)}
      data-platform={platform}
    >
      {icon}
      <span>{children}</span>
      {action}
    </div>
  )
})

/**
 * What a view shows with nothing in it (ContentUnavailableView): an icon, a heading, a line or two
 * of text and an action, centred. What a <div> takes is passed on, its ref included.
 */
export const EmptyState = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement> & { heading: ReactNode; icon?: ReactNode; action?: ReactNode }
>(function EmptyState({ heading, icon, action, className, children, ...rest }, ref) {
  const platform = useContext(GlassPlatform)
  return (
    <div
      {...rest}
      ref={ref}
      className={classes('meniscus-glass-empty', className)}
      data-platform={platform}
    >
      {icon}
      <h3>{heading}</h3>
      {children !== undefined && <p>{children}</p>}
      {action}
    </div>
  )
})
