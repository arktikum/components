import type { HTMLAttributes, KeyboardEvent } from 'react'

import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react'

import { useReturnFocus } from '@/hooks/useReturnFocus.ts'
import { cx } from '@/utils/classNames.ts'

import type { PopoverPlacement } from './popoverPosition.ts'

import styles from './Popover.module.css'
import { getPopoverPosition } from './popoverPosition.ts'

export interface PopoverProps extends HTMLAttributes<HTMLDivElement> {
  /** The popover follows an element, and stays at a rectangle, e.g. `new DOMRect(e.clientX, e.clientY)` */
  anchor: HTMLElement | DOMRect
  placement?: PopoverPlacement
  /** Called on Escape and on a press outside of the popover and its anchor */
  onClose: () => void
}

/** Is open while it is rendered. It is above everything else and is never clipped by its parents. */
export const Popover = forwardRef<HTMLDivElement, PopoverProps>(function Popover(
  { anchor, placement = 'below', onClose, className, onKeyDown, children, ...props },
  forwardedRef
) {
  const ref = useRef<HTMLDivElement>(null)
  useImperativeHandle(forwardedRef, () => ref.current!)

  // Strict mode runs the effects twice, and the focus is already lost the second time
  const autoFocusedRef = useRef<HTMLElement | null>(null)
  const anchorElement = 'getBoundingClientRect' in anchor ? anchor : null

  useReturnFocus(ref, anchorElement)

  useLayoutEffect(() => {
    const popover = ref.current
    if (!popover) return

    popover.popover = 'manual'
    popover.showPopover()

    const { activeElement } = popover.ownerDocument
    if (popover.contains(activeElement)) autoFocusedRef.current = activeElement as HTMLElement
    const target = autoFocusedRef.current ?? popover
    target.focus({ preventScroll: true })

    return () => popover.hidePopover()
  }, [])

  useLayoutEffect(() => {
    const popover = ref.current
    const view = popover?.ownerDocument.defaultView
    if (!popover || !view) return

    let anchorRect: DOMRect
    const update = () => {
      // An anchor in a virtualized list may be already removed
      if (!anchorElement) anchorRect = anchor as DOMRect
      else if (anchorElement.isConnected || !anchorRect) anchorRect = anchorElement.getBoundingClientRect()

      const { clientWidth, clientHeight } = popover.ownerDocument.documentElement
      const bounds = new DOMRect(0, 0, clientWidth, clientHeight)
      const { x, y } = getPopoverPosition(popover.getBoundingClientRect(), anchorRect, bounds, placement)
      popover.style.translate = `${x}px ${y}px`
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(popover)
    view.addEventListener('resize', update)
    view.addEventListener('scroll', update, { capture: true, passive: true })
    return () => {
      observer.disconnect()
      view.removeEventListener('resize', update)
      view.removeEventListener('scroll', update, { capture: true })
    }
  }, [anchor, anchorElement, placement])

  useEffect(() => {
    const popover = ref.current
    if (!popover) return

    const { ownerDocument } = popover
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node
      // The click on the anchor may close the popover itself
      if (!popover.contains(target) && !anchorElement?.contains(target)) onClose()
    }
    ownerDocument.addEventListener('pointerdown', handlePointerDown, { capture: true })
    return () => ownerDocument.removeEventListener('pointerdown', handlePointerDown, { capture: true })
  }, [anchorElement, onClose])

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    if (e.key === 'Escape') {
      // Otherwise it could also close what is below the popover, and the browser would close a dialog
      e.stopPropagation()
      e.preventDefault()
      onClose()
    }
  }

  return (
    <div
      ref={ref}
      className={cx(styles.popover, className)}
      role="dialog"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {children}
    </div>
  )
})
