import { Children, isValidElement, useLayoutEffect, useRef, type ReactNode } from 'react'
import { revealed, stacked } from '../motion.js'
import { Button } from './buttons.js'
import { classes } from './surfaces.js'

/** A cross, drawn in the text's colour. */
const Cross = () => (
  <svg className="meniscus-glass-cross" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M7 7l10 10M17 7 7 17"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
)

/**
 * Notification Center: a header (its title and, with `onClear`, a round button of glass that
 * clears it) over a list of notifications that scrolls. As the list travels the header comes in
 * (motion.ts `reveal`: faded and blurred at rest, clear after 24pt), each of its parts on its own,
 * so the button's glass still sees the page; an item entering the stack at the bottom edge is
 * scaled by where its centre is (`stack`), lying beneath the one above it. The glass moves as it
 * rests.
 */
export function NotificationList({
  label,
  clearLabel = 'Clear all',
  onClear,
  className,
  children,
}: {
  label: string
  clearLabel?: string
  onClear?(): void
  className?: string
  children: ReactNode
}) {
  const header = useRef<HTMLElement>(null),
    list = useRef<HTMLDivElement>(null)
  // Reads only refs: any render's serves.
  const arrange = () => {
    const scroller = list.current!,
      travel = scroller.scrollTop,
      { opacity, blur } = revealed(travel)
    for (const part of header.current!.children as HTMLCollectionOf<HTMLElement>) {
      part.style.opacity = String(opacity)
      part.style.filter = blur ? `blur(${blur}px)` : ''
    }
    const edge = travel + scroller.clientHeight
    for (const item of scroller.children as HTMLCollectionOf<HTMLElement>)
      item.style.scale = String(stacked(edge - item.offsetTop - item.offsetHeight / 2))
  }
  useLayoutEffect(arrange)
  useLayoutEffect(() => {
    const resized = new ResizeObserver(arrange)
    resized.observe(list.current!)
    return () => resized.disconnect()
  }, [])
  const items = Children.toArray(children)
  return (
    <div className={classes('meniscus-glass-nc', className)}>
      <header ref={header}>
        <h2>{label}</h2>
        {onClear && (
          <Button kind="round" role="control.round" aria-label={clearLabel} onClick={onClear}>
            <Cross />
          </Button>
        )}
      </header>
      <div
        ref={list}
        role="list"
        aria-label={label}
        className="meniscus-glass-nc-list"
        onScroll={arrange}
      >
        {items.map((item, index) => (
          <div
            key={isValidElement(item) ? item.key : index}
            role="listitem"
            className="meniscus-glass-nc-item"
            style={{ zIndex: items.length - index }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
