/** All functions work with the local time */

const MS_PER_DAY = 24 * 60 * 60 * 1000

/** Date in the YYYY-MM-DD format */
export function toDateString(date: Date): string {
  return `${date.getFullYear()}-${padStart(date.getMonth() + 1)}-${padStart(date.getDate())}`
}

/** Time in the HH:MM format */
export function toTimeString(date: Date): string {
  return `${padStart(date.getHours())}:${padStart(date.getMinutes())}`
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/** Keeps the time, even when the days are shorter or longer because of daylight saving */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

/** Number of midnights between the dates */
export function differenceInDays(from: Date, to: Date): number {
  return Math.round((startOfDay(to).getTime() - startOfDay(from).getTime()) / MS_PER_DAY)
}

export function getMinuteOfDay(date: Date): number {
  return date.getHours() * 60 + date.getMinutes()
}

/** Minutes outside of the day lead to the neighbouring days */
export function setMinuteOfDay(day: Date, minutes: number): Date {
  return new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0, minutes)
}

function padStart(value: number): string {
  return String(value).padStart(2, '0')
}
