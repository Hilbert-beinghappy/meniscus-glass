let plates = 0

/*
 * A plate: the box a glass's filter is laid on where the element's own backdrop filter cannot carry
 * it (glass.ts: a face that shows past its box; group.ts: a group's joined glass). It lies just
 * before the element, in its layer, and goes wherever the page moves the element: in flow, anchored
 * to it (CSS anchor positioning, which follows any layout, its transform included); absolutely
 * placed (where an anchor laid out after the plate is not one), at the offset last measured within
 * the containing block they share, measured again as that block changes size.
 */
export function createPlate(element: HTMLElement, moved: () => void) {
  const name = `--meniscus-glass-plate-${++plates}`,
    own = element.style.getPropertyValue('anchor-name'),
    style = getComputedStyle(element),
    shown = style.getPropertyValue('anchor-name')
  element.style.setProperty('anchor-name', shown === 'none' ? name : `${shown}, ${name}`)
  const plate = document.createElement('div')
  plate.dataset.glassPlate = ''
  plate.setAttribute('aria-hidden', 'true')
  plate.style.cssText = `position:absolute;position-anchor:${name};margin:0;box-sizing:border-box;pointer-events:none;backdrop-filter:none;z-index:${style.zIndex}`
  element.before(plate)
  const block = new ResizeObserver(moved)
  block.observe(plate.offsetParent ?? document.documentElement)
  // Where it lies within the containing block when no anchor places it, its offset from there, and
  // all it was last given: nothing is written again that has not changed.
  let left = 0,
    top = 0,
    offset = { x: 0, y: 0 },
    given = ''
  return {
    plate,
    /** Lays it over `x`, `y` (from the element's box as drawn), `width` by `height` (CSS px). */
    place(x: number, y: number, width: number, height: number) {
      const box = element.getBoundingClientRect(),
        at = plate.getBoundingClientRect()
      left += box.left - at.left + offset.x
      top += box.top - at.top + offset.y
      offset = { x, y }
      const next = `${left}/${top}/${x}/${y}/${width}/${height}`
      if (next === given) return
      given = next
      plate.style.left = `anchor(left, ${left}px)`
      plate.style.top = `anchor(top, ${top}px)`
      plate.style.margin = `${y}px 0 0 ${x}px`
      plate.style.width = `${width}px`
      plate.style.height = `${height}px`
    },
    remove() {
      block.disconnect()
      plate.remove()
      element.style.setProperty('anchor-name', own)
    },
  }
}
