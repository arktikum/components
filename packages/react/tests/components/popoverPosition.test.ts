import assert from 'node:assert/strict'
import { describe, test } from 'vitest'

import { getPopoverPosition } from '@/components/Popover/popoverPosition.ts'

const POPOVER = { width: 300, height: 200 }
const BOUNDS = rect(0, 0, 1000, 800)

function rect(left: number, top: number, width: number, height: number): DOMRectReadOnly {
  const edges = { left, top, right: left + width, bottom: top + height }
  return { ...edges, x: left, y: top, width, height, toJSON: () => edges }
}

describe('getPopoverPosition', () => {
  test.each([
    ['on the right', rect(100, 100, 100, 50), { x: 208, y: 100 }],
    ['on the left when there is no space on the right', rect(850, 100, 100, 50), { x: 542, y: 100 }],
    ['below a wide anchor', rect(400, 100, 600, 50), { x: 400, y: 158 }],
    ['above a wide anchor when there is no space below', rect(400, 700, 600, 50), { x: 400, y: 492 }],
    ['inside of the bounds', rect(100, 750, 100, 50), { x: 208, y: 592 }],
  ])('should put a popover beside the anchor: %s', (_name, anchor, expected) => {
    assert.deepEqual(getPopoverPosition(POPOVER, anchor, BOUNDS, 'beside'), expected)
  })

  test.each([
    ['aligned with its left edge', rect(100, 100, 100, 50), { x: 100, y: 158 }],
    ['above when there is no space', rect(100, 700, 100, 50), { x: 100, y: 492 }],
    ['inside of the bounds', rect(950, 100, 40, 20), { x: 692, y: 128 }],
  ])('should put a popover below the anchor: %s', (_name, anchor, expected) => {
    assert.deepEqual(getPopoverPosition(POPOVER, anchor, BOUNDS, 'below'), expected)
  })

  test('should show the beginning of a popover that is too large', () => {
    const position = getPopoverPosition(POPOVER, rect(50, 50, 10, 10), rect(20, 30, 100, 100), 'beside')
    assert.deepEqual(position, { x: 28, y: 38 })
  })
})
