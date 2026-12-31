import { ValueInput } from '@/components/Input/index.ts'
import { toDateString, toTimeString } from '@/utils/date.ts'

export interface DateInputProps {
  /** Name of the value for screen readers, e.g. "Start" */
  label: string
  /** Shown and edited in the local time */
  value: Date
  withTime?: boolean
  /** Without `withTime`, the time of the value is kept */
  onChange: (value: Date) => void
}

export function DateInput({ label, value, withTime = false, onChange }: DateInputProps) {
  const day = toDateString(value)
  const time = toTimeString(value)

  return (
    <>
      <ValueInput
        type="date"
        aria-label={`${label} date`}
        value={day}
        onChange={(day) => onChange(new Date(`${day}T${time}`))}
      />
      {withTime && (
        <ValueInput
          type="time"
          aria-label={`${label} time`}
          value={time}
          onChange={(time) => onChange(new Date(`${day}T${time}`))}
        />
      )}
    </>
  )
}
