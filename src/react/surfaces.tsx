import { createElement, type AriaRole, type HTMLAttributes, type ReactNode } from 'react'
import type { Material } from '../material.js'
import type { MaterialId } from '../materials.js'
import type { Role } from '../roles.js'
import { useGlass } from './use-glass.js'

/** What a surface is for, and the material that draws it instead of the role's, if any. */
export interface Surface {
  role?: Role
  material?: MaterialId | Material
}
export type GlassProps = Omit<HTMLAttributes<HTMLElement>, 'role'> &
  Surface & {
    /** The element drawn: a `div` unless named. */
    as?: keyof HTMLElementTagNameMap
    /** Its ARIA role (`role` is the glass's). */
    ariaRole?: AriaRole
  }

export const classes = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

/**
 * A piece of glass: the element named (`as`), drawn in the material its platform gives `role`
 * (a card's unless named), or `material`. Where the platform has no glass for the role it is a
 * plain element. Glass inside it would see nothing behind it: lay glass over glass as siblings.
 */
export function Glass({
  as = 'div',
  role = 'card',
  material,
  ariaRole,
  className,
  children,
  ...rest
}: GlassProps) {
  const glass = useGlass<HTMLElement>({ role, material })
  return createElement(
    as,
    {
      ...rest,
      ref: glass.ref,
      role: ariaRole,
      className: classes('meniscus-glass-surface', className),
      'data-glass': glass.glass ? role : undefined,
      'data-role': role,
      'data-platform': glass.platform,
    },
    children,
  )
}

/** A sidebar, of the `sidebar` glass: a navigation landmark of rows. */
export function Sidebar({
  label,
  role = 'sidebar',
  className,
  ...rest
}: GlassProps & { label: string }) {
  return (
    <Glass
      as="nav"
      role={role}
      aria-label={label}
      className={classes('meniscus-glass-sidebar', className)}
      {...rest}
    />
  )
}

/** A row of a sidebar; the selected one is the current page, laid on a fill. */
export function SidebarItem({
  selected = false,
  onClick,
  icon,
  children,
}: {
  selected?: boolean
  onClick(): void
  icon?: ReactNode
  children: ReactNode
}) {
  return (
    <button
      type="button"
      className="meniscus-glass-sidebar-item"
      aria-current={selected ? 'page' : undefined}
      onClick={onClick}
    >
      {icon}
      <span>{children}</span>
    </button>
  )
}
