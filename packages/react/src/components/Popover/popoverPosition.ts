export type PopoverPlacement = 'below' | 'beside'

const GAP = 8

/**
 * Falls back to the other side of the anchor when there isn't enough space.
 * A popover that doesn't fit beside the anchor is placed below or above it.
 */
export function getPopoverPosition(
  popover: Pick<DOMRectReadOnly, 'height' | 'width'>,
  anchor: DOMRectReadOnly,
  bounds: DOMRectReadOnly,
  placement: PopoverPlacement
): { x: number; y: number } {
  const fitX = (x: number) => clamp(x, bounds.left + GAP, bounds.right - GAP - popover.width)
  const fitY = (y: number) => clamp(y, bounds.top + GAP, bounds.bottom - GAP - popover.height)

  if (placement === 'beside') {
    const right = anchor.right + GAP
    if (fitX(right) === right) return { x: right, y: fitY(anchor.top) }

    const left = anchor.left - GAP - popover.width
    if (fitX(left) === left && anchor.width <= popover.width) return { x: left, y: fitY(anchor.top) }
  }

  const below = anchor.bottom + GAP
  const above = anchor.top - GAP - popover.height
  return { x: fitX(anchor.left), y: fitY(fitY(below) === below ? below : above) }
}

/** The minimum wins, so the beginning of a popover stays visible when there isn't enough space for all of it */
function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(value, max))
}
