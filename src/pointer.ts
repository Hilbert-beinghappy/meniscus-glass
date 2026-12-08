export type DragEnd = 'up' | 'cancel'
export function capturePointer(
  element: HTMLElement,
  event: PointerEvent,
  move: (event: PointerEvent) => void,
  end: (reason: DragEnd) => void,
) {
  const id = event.pointerId
  let finished = false
  const finish = (reason: DragEnd) => {
    if (finished) return
    finished = true
    window.removeEventListener('pointermove', moving)
    window.removeEventListener('pointerup', up)
    window.removeEventListener('pointercancel', cancel)
    window.removeEventListener('blur', blur)
    document.removeEventListener('lostpointercapture', lost, true)
    if (element.hasPointerCapture(id)) element.releasePointerCapture(id)
    delete document.documentElement.dataset.controlDrag
    end(reason)
  }
  const moving = (e: PointerEvent) => {
    if (e.pointerId === id) {
      if (e.buttons === 0) finish('cancel')
      else move(e)
    }
  }
  const up = (e: PointerEvent) => {
    if (e.pointerId === id) finish('up')
  }
  const cancel = (e: PointerEvent) => {
    if (e.pointerId === id) finish('cancel')
  }
  const blur = () => finish('cancel')
  // Its capture is lost at the element, or, once the element is removed, at the document.
  const lost = (e: PointerEvent) => {
    if (e.pointerId === id && (e.target === element || e.target === document)) finish('cancel')
  }
  element.setPointerCapture(id)
  document.documentElement.dataset.controlDrag = ''
  window.addEventListener('pointermove', moving)
  window.addEventListener('pointerup', up)
  window.addEventListener('pointercancel', cancel)
  window.addEventListener('blur', blur)
  document.addEventListener('lostpointercapture', lost, true)
  return blur
}

/** Suppress only the native click immediately following a completed drag. */
export function swallowDragClick() {
  const remove = () => {
    window.removeEventListener('click', click, true)
    window.removeEventListener('pointerdown', remove, true)
    clearTimeout(timer)
  }
  const click = (event: MouseEvent) => {
    if (!event.isTrusted || event.detail === 0) return
    event.preventDefault()
    event.stopImmediatePropagation()
    remove()
  }
  const timer = setTimeout(remove, 100)
  window.addEventListener('click', click, true)
  window.addEventListener('pointerdown', remove, true)
}
