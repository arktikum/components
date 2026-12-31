import { addDays, differenceInDays, getMinuteOfDay, setMinuteOfDay, startOfDay } from '@/utils/date.ts'

/** Local dates. The end is exclusive: January 5 without a time ends on January 6 at 00:00 */
export interface DateRange {
  readonly startDate: Date
  readonly endDate: Date
  /** Takes whole days, without a time */
  readonly allDay: boolean
}

const DEFAULT_START_MINUTE = 9 * 60

export function getLastDay({ startDate, endDate }: DateRange): Date {
  return startOfDay(endDate > startDate ? new Date(endDate.getTime() - 1) : endDate)
}

/** Keeps the length of the range */
export function changeStart({ startDate, endDate, allDay }: DateRange, date: Date): DateRange {
  if (allDay) {
    const days = differenceInDays(startDate, date)
    return { startDate: addDays(startDate, days), endDate: addDays(endDate, days), allDay }
  }
  return { startDate: date, endDate: new Date(date.getTime() + endDate.getTime() - startDate.getTime()), allDay }
}

/** The last day when the range takes whole days, or the exact end. The range never ends before the start */
export function changeEnd({ startDate, allDay }: DateRange, date: Date): DateRange {
  if (allDay) return { startDate, endDate: addDays(date > startDate ? date : startDate, 1), allDay }
  if (date > startDate) return { startDate, endDate: date, allDay }

  // "22:00 - 2:00" ends on the next day
  const endMinute = getMinuteOfDay(date)
  const isNextDay = endMinute <= getMinuteOfDay(startDate)
  return { startDate, endDate: setMinuteOfDay(addDays(startDate, isNextDay ? 1 : 0), endMinute), allDay }
}

/** Covers the same days */
export function changeAllDay(range: DateRange, allDay: boolean, defaultDuration: number): DateRange {
  const firstDay = startOfDay(range.startDate)
  const lastDay = getLastDay(range)
  if (allDay) return { startDate: firstDay, endDate: addDays(lastDay, 1), allDay }

  return {
    startDate: setMinuteOfDay(firstDay, DEFAULT_START_MINUTE),
    endDate: setMinuteOfDay(lastDay, DEFAULT_START_MINUTE + defaultDuration),
    allDay,
  }
}
