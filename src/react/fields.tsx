import {
  forwardRef,
  useId,
  type ComponentPropsWithRef,
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react'
import { setRef } from './hooks.js'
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
 * What a field's frame takes: its role or material, its class and style, what lies on it before
 * and after the text (an icon, a button drawn on it), and anything else a <label> takes in
 * `frame` (`data-*`, handlers, its ref). Everything else goes to the control itself, its ref
 * included. A text field, a search field, a text area and a pop-up button are the platform's own
 * (not glass) unless given a role (or a material): then they are that glass, and their text is
 * drawn on it (a composer's, `role="field"`).
 */
type Frame = Surface & {
  start?: ReactNode
  end?: ReactNode
  className?: string
  style?: CSSProperties
  frame?: ComponentPropsWithRef<'label'> & { [data: `data-${string}`]: string | undefined }
}
export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'role'> & Frame
export type TextAreaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'role'> &
  Frame & {
    /** large: a composer's, 46 tall on the Mac, 14pt text on 22pt lines, its buttons 32 within. */
    size?: 'regular' | 'large'
  }
export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'role'> & Frame

/*
 * The frame around a control: a label for it by id (so that a press on the frame beside the text
 * reaches the text, not a button lying on it), the control between what lies at its start and its
 * end. Glass where it is given a role or a material, the platform's field where not.
 */
function Field({
  id,
  role,
  material,
  search,
  multiline,
  size,
  className,
  style,
  start,
  end,
  frame: { ref, ...frame } = {},
  children,
}: Frame & {
  id: string
  search?: boolean
  multiline?: boolean
  size?: TextAreaProps['size']
  children: ReactNode
}) {
  const glassy = role !== undefined || material !== undefined,
    glass = useGlass<HTMLLabelElement>({ role: role ?? 'field', material }, glassy)
  return (
    <label
      {...frame}
      ref={(node) => {
        glass.ref.current = node
        setRef(ref, node)
      }}
      htmlFor={id}
      role={search ? 'search' : undefined}
      className={classes('meniscus-glass-surface meniscus-glass-field', className)}
      style={style}
      data-multiline={multiline || undefined}
      data-size={size}
      data-glass={glassy && glass.glass ? (role ?? 'field') : undefined}
      data-role={role}
      data-platform={glass.platform}
    >
      {start}
      {children}
      {end}
    </label>
  )
}

/**
 * A text field: the platform's (a light fill under a hairline on the Mac, a white box under a
 * faint edge on iOS), or the glass of the role given; disabled, the field at 0.4 (on glass, its
 * content, the glass unchanged).
 */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { role, material, start, end, className, style, frame, ...input },
  ref,
) {
  const id = useId()
  return (
    <Field {...{ role, material, start, end, className, style, frame }} id={input.id ?? id}>
      <input type="text" {...input} id={input.id ?? id} ref={ref} />
    </Field>
  )
})

/**
 * A search field, a search landmark, with a magnifying glass: the platform's capsule (the Mac's
 * light fill, iOS's tertiary fill), or the glass of the role given (iOS's floating search capsule,
 * `role="search"`).
 */
export const SearchField = forwardRef<HTMLInputElement, TextFieldProps>(function SearchField(
  { role, material, start = <Magnifier />, end, className, style, frame, ...input },
  ref,
) {
  const id = useId()
  return (
    <Field {...{ role, material, start, end, className, style, frame }} id={input.id ?? id} search>
      <input type="search" {...input} id={input.id ?? id} ref={ref} />
    </Field>
  )
})

/**
 * A text area that grows with what is written in it (one line unless given `rows`), up to eight
 * lines, then scrolls: the platform's field, or a composer of the `field` glass (`role="field"`), its
 * buttons at its start and end drawn on it.
 */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { role, material, size, start, end, className, style, frame, rows = 1, ...textarea },
  ref,
) {
  const id = useId()
  return (
    <Field
      {...{ role, material, size, start, end, className, style, frame }}
      id={textarea.id ?? id}
      multiline
    >
      <textarea rows={rows} {...textarea} id={textarea.id ?? id} ref={ref} />
    </Field>
  )
})

/** Up and down chevrons: a pop-up button's, the lower half a pixel further off the upper than
 *  their box's middle on the Mac (measured: scripts/native-ab). */
const Chevrons = () => (
  <svg
    className="meniscus-glass-chevrons"
    viewBox="0 0 7 11"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M0.9 4.1 3.5 1.2l2.6 2.9M0.9 7.45l2.6 2.9 2.6-2.9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
)

/**
 * A pop-up button (the Mac's) or a menu button (iOS's): a native <select>, its list, keys and what
 * assistive technology reads all the system's, with up and down chevrons at its end. The
 * platform's (a bordered button on the Mac, its label and chevrons in the accent on iOS), whole
 * at 0.4 disabled; or the glass of the role given, its content at 0.4 disabled, the glass
 * unchanged.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { role, material, start, end = <Chevrons />, className, style, frame, ...select },
  ref,
) {
  const id = useId()
  return (
    <Field
      {...{ role, material, start, end, style, frame }}
      id={select.id ?? id}
      className={classes('meniscus-glass-select', className)}
    >
      <select {...select} id={select.id ?? id} ref={ref} />
    </Field>
  )
})
