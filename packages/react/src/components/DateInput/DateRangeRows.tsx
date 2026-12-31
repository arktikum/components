import { Checkbox } from '@/components/Checkbox/index.ts'
import { FormRow } from '@/components/Form/index.ts'

import type { DateRange } from './rangeChanges.ts'

import { DateInput } from './DateInput.tsx'
import { changeAllDay, changeEnd, changeStart, getLastDay } from './rangeChanges.ts'

export interface DateRangeRowsProps {
  value: DateRange
  /** Length in minutes that a range of one day gets together with a time. One hour by default */
  defaultDuration?: number
  onChange: (value: DateRange) => void
}

/** `FormRow`s for the start, the end and whether the range takes whole days. */
export function DateRangeRows({ value, defaultDuration = 60, onChange }: DateRangeRowsProps) {
  const { startDate, endDate, allDay } = value

  return (
    <>
      <FormRow>
        <Checkbox
          checked={allDay}
          onChange={(e) => onChange(changeAllDay(value, e.target.checked, defaultDuration))}
        >
          All day
        </Checkbox>
      </FormRow>
      <FormRow label="Starts">
        <DateInput
          label="Start"
          value={startDate}
          withTime={!allDay}
          onChange={(date) => onChange(changeStart(value, date))}
        />
      </FormRow>
      <FormRow label="Ends">
        <DateInput
          label="End"
          value={allDay ? getLastDay(value) : endDate}
          withTime={!allDay}
          onChange={(date) => onChange(changeEnd(value, date))}
        />
      </FormRow>
    </>
  )
}
