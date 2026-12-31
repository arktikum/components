import {
  Button,
  DateInput,
  type DateRange,
  DateRangeRows,
  FormLayout,
  FormRow,
  Input,
  Popover,
  Select,
  Textarea,
  ValueInput,
} from '@arktikum/components-react'
import { useState } from 'react'

import styles from './FormExample.module.css'

export function FormExample() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [dates, setDates] = useState<DateRange>({
    startDate: new Date(2026, 0, 29),
    endDate: new Date(2026, 1, 24),
    allDay: true,
  })
  const [deadline, setDeadline] = useState(new Date(2026, 2, 1))
  const [reminder, setReminder] = useState(new Date(2026, 1, 27, 9, 30))
  const [progress, setProgress] = useState(40)

  return (
    <>
      <Button
        aria-expanded={anchor !== null}
        onClick={(e) => setAnchor(anchor ? null : e.currentTarget)}
      >
        Form
      </Button>
      {anchor && (
        <Popover
          className={styles.popover}
          anchor={anchor}
          aria-label="Edit the task"
          onClose={() => setAnchor(null)}
        >
          <FormLayout>
            <FormRow
              label="Name"
              htmlFor="task-name"
            >
              <Input
                id="task-name"
                defaultValue="Implementation"
              />
            </FormRow>
            <DateRangeRows
              value={dates}
              onChange={setDates}
            />
            <FormRow label="Deadline">
              <DateInput
                label="Deadline"
                value={deadline}
                onChange={setDeadline}
              />
            </FormRow>
            <FormRow label="Reminder">
              <DateInput
                label="Reminder"
                value={reminder}
                withTime
                onChange={setReminder}
              />
            </FormRow>
            <FormRow
              label="Progress"
              htmlFor="task-progress"
            >
              <ValueInput
                id="task-progress"
                type="number"
                min={0}
                max={100}
                value={String(progress)}
                onChange={(value) => setProgress(Number(value))}
              />
              %
            </FormRow>
            <FormRow
              label="Priority"
              htmlFor="task-priority"
            >
              <Select
                id="task-priority"
                width="fullWidth"
              >
                <option>Normal</option>
                <option>High</option>
              </Select>
            </FormRow>
            <FormRow
              label="Description"
              htmlFor="task-description"
            >
              <Textarea
                id="task-description"
                placeholder="Add description"
              />
            </FormRow>
          </FormLayout>
        </Popover>
      )}
    </>
  )
}
