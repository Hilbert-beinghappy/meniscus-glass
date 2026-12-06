import type { AriaRole, ReactNode } from 'react'
import { classes, Glass, type Surface } from './surfaces.js'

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

export type FieldProps = Surface & {
  label: string
  value: string
  onChange(value: string): void
  placeholder?: string
  disabled?: boolean
  className?: string
}

function Field({
  type,
  icon,
  ariaRole,
  role,
  material,
  label,
  value,
  onChange,
  placeholder,
  disabled,
  className,
}: FieldProps & { type: string; icon?: ReactNode; ariaRole?: AriaRole }) {
  return (
    <Glass
      as="label"
      role={role}
      material={material}
      ariaRole={ariaRole}
      className={classes('meniscus-glass-field', className)}
    >
      {icon}
      <input
        type={type}
        aria-label={label}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      />
    </Glass>
  )
}

/** A text field of the `field` glass; disabled, its content at 0.4 and the glass unchanged. */
export const TextField = ({ role = 'field', ...props }: FieldProps) => (
  <Field type="text" role={role} {...props} />
)

/** A search field of the `search` glass, a search landmark, with a magnifying glass. */
export const SearchField = ({ role = 'search', ...props }: FieldProps) => (
  <Field type="search" ariaRole="search" icon={<Magnifier />} role={role} {...props} />
)
