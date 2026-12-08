import {
  forwardRef,
  useId,
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react'
import { classes, type Surface } from './surfaces.js'
import { useGlass } from './use-glass.js'

/** A magnifying glass, drawn in the text's colour. */
export const Magnifier = () => (
  <svg className="meniscus-glass-magnifier" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm4.6 11.1L20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
)

/**
 * What a field's glass takes: its role or material, its class and style, and what lies on it
 * before and after the text (an icon, a button drawn on the glass). Everything else goes to the
 * control itself, its ref included.
 */
type Frame = Surface & {
  start?: ReactNode
  end?: ReactNode
  className?: string
  style?: CSSProperties
}
export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'role'> & Frame
export type TextAreaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'role'> & Frame
export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'role'> & Frame

/*
 * The glass around a control: a label for it by id (so that a press on the glass beside the text
 * reaches the text, not a button lying on the glass), the control between what lies at its start
 * and its end.
 */
function Field({
  id,
  role,
  material,
  search,
  multiline,
  className,
  style,
  start,
  end,
  children,
}: Frame & {
  role: NonNullable<Surface['role']>
  id: string
  search?: boolean
  multiline?: boolean
  children: ReactNode
}) {
  const glass = useGlass<HTMLLabelElement>({ role, material })
  return (
    <label
      ref={glass.ref}
      htmlFor={id}
      role={search ? 'search' : undefined}
      className={classes('meniscus-glass-surface meniscus-glass-field', className)}
      style={style}
      data-multiline={multiline || undefined}
      data-glass={glass.glass ? role : undefined}
      data-role={role}
      data-platform={glass.platform}
    >
      {start}
      {children}
      {end}
    </label>
  )
}

/** A text field of the `field` glass; disabled, its content at 0.4 and the glass unchanged. */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { role = 'field', material, start, end, className, style, ...input },
  ref,
) {
  const id = useId()
  return (
    <Field {...{ role, material, start, end, className, style }} id={input.id ?? id}>
      <input type="text" {...input} id={input.id ?? id} ref={ref} />
    </Field>
  )
})

/** A search field of the `search` glass, a search landmark, with a magnifying glass. */
export const SearchField = forwardRef<HTMLInputElement, TextFieldProps>(function SearchField(
  { role = 'search', material, start = <Magnifier />, end, className, style, ...input },
  ref,
) {
  const id = useId()
  return (
    <Field {...{ role, material, start, end, className, style }} id={input.id ?? id} search>
      <input type="search" {...input} id={input.id ?? id} ref={ref} />
    </Field>
  )
})

/**
 * A text area of the `field` glass that grows with what is written in it (one line unless given
 * `rows`), up to eight lines, then scrolls: a composer's, with its buttons at its start and end.
 */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { role = 'field', material, start, end, className, style, rows = 1, ...textarea },
  ref,
) {
  const id = useId()
  return (
    <Field {...{ role, material, start, end, className, style }} id={textarea.id ?? id} multiline>
      <textarea rows={rows} {...textarea} id={textarea.id ?? id} ref={ref} />
    </Field>
  )
})

/** Up and down chevrons: a pop-up button's. */
const Chevrons = () => (
  <svg className="meniscus-glass-chevrons" viewBox="0 0 12 16" aria-hidden="true">
    <path
      d="M3 6l3-3 3 3M3 10l3 3 3-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/**
 * A pop-up button (the Mac's) or a menu button (iOS's) of the `control` glass: a native <select>,
 * its list, keys and what assistive technology reads all the system's, with up and down chevrons
 * at its end. Disabled, its content is at 0.4 and the glass unchanged.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { role = 'control', material, start, end = <Chevrons />, className, style, ...select },
  ref,
) {
  const id = useId()
  return (
    <Field
      {...{ role, material, start, end, style }}
      id={select.id ?? id}
      className={classes('meniscus-glass-select', className)}
    >
      <select {...select} id={select.id ?? id} ref={ref} />
    </Field>
  )
})
