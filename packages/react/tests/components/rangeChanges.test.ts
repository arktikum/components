import assert from 'node:assert/strict'
import { describe, test } from 'vitest'

import type { DateRange } from '@/components/DateInput/rangeChanges.ts'

import { changeAllDay, changeEnd, changeStart } from '@/components/DateInput/rangeChanges.ts'

function timed(startDate: string, endDate: string): DateRange {
  return { startDate: new Date(startDate), endDate: new Date(endDate), allDay: false }
}

function allDay(startDate: string, endDate: string): DateRange {
  return { startDate: new Date(`${startDate}T00:00`), endDate: new Date(`${endDate}T00:00`), allDay: true }
}

describe('changeStart', () => {
  test('should keep the length of the range', () => {
    assert.deepEqual(
      changeStart(timed('2026-01-05T10:00', '2026-01-05T11:30'), new Date('2026-01-07T09:05')),
      timed('2026-01-07T09:05', '2026-01-07T10:35')
    )
    assert.deepEqual(
      changeStart(allDay('2026-01-05', '2026-01-08'), new Date('2026-02-01T00:00')),
      allDay('2026-02-01', '2026-02-04')
    )
  })

  test('should keep whole days when the clocks change', () => {
    assert.deepEqual(
      changeStart(allDay('2026-03-16', '2026-03-23'), new Date('2026-03-23T00:00')),
      allDay('2026-03-23', '2026-03-30')
    )
  })
})

describe('changeEnd', () => {
  const range = timed('2026-01-05T22:00', '2026-01-05T23:00')

  test('should change the end', () => {
    assert.deepEqual(changeEnd(range, new Date('2026-01-05T23:45')), timed('2026-01-05T22:00', '2026-01-05T23:45'))
  })

  test('should move the end to the next day when the time is before the start', () => {
    assert.deepEqual(changeEnd(range, new Date('2026-01-05T02:00')), timed('2026-01-05T22:00', '2026-01-06T02:00'))
  })

  test('should not let the range end before the day when it starts', () => {
    assert.deepEqual(changeEnd(range, new Date('2026-01-02T23:00')), range)
  })

  test('should include the last day of a range without a time', () => {
    const conference = allDay('2026-01-05', '2026-01-06')

    assert.deepEqual(changeEnd(conference, new Date('2026-01-07T00:00')), allDay('2026-01-05', '2026-01-08'))
    assert.deepEqual(changeEnd(conference, new Date('2026-01-01T00:00')), conference)
  })
})

describe('changeAllDay', () => {
  test('should cover all days of a range with a time', () => {
    assert.deepEqual(
      changeAllDay(timed('2026-01-05T22:00', '2026-01-06T02:00'), true, 60),
      allDay('2026-01-05', '2026-01-07')
    )
  })

  test('should start in the morning when the range gets a time', () => {
    assert.deepEqual(
      changeAllDay(allDay('2026-01-05', '2026-01-06'), false, 60),
      timed('2026-01-05T09:00', '2026-01-05T10:00')
    )
  })
})
