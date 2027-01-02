import {
  Button,
  CalendarIcon,
  ChevronIcon,
  ChevronsUpDownIcon,
  CloseIcon,
  CollapseIcon,
  ColumnsIcon,
  CriticalPathIcon,
  CriticalPathOutlineIcon,
  EditIcon,
  ExpandIcon,
  FilterIcon,
  GitHubIcon,
  GroupButton,
  IconButton,
  MoreIcon,
  PlusIcon,
  Select,
  SidebarIcon,
  ThemeIcon,
  TodayFocusIcon,
  TodayIcon,
  TrashIcon,
} from '@arktikum/components-react'
import { type ChangeEvent, useState } from 'react'

import styles from './ComponentsExample.module.css'

const ICONS = [
  { name: 'CalendarIcon', icon: <CalendarIcon /> },
  { name: 'ChevronIcon', icon: <ChevronIcon /> },
  { name: 'ChevronsUpDownIcon', icon: <ChevronsUpDownIcon /> },
  { name: 'CloseIcon', icon: <CloseIcon /> },
  { name: 'CollapseIcon', icon: <CollapseIcon /> },
  { name: 'ColumnsIcon', icon: <ColumnsIcon /> },
  { name: 'CriticalPathIcon', icon: <CriticalPathIcon /> },
  { name: 'CriticalPathOutlineIcon', icon: <CriticalPathOutlineIcon /> },
  { name: 'EditIcon', icon: <EditIcon /> },
  { name: 'ExpandIcon', icon: <ExpandIcon /> },
  { name: 'FilterIcon', icon: <FilterIcon /> },
  { name: 'FilterIcon (active)', icon: <FilterIcon active /> },
  { name: 'GitHubIcon', icon: <GitHubIcon /> },
  { name: 'MoreIcon', icon: <MoreIcon /> },
  { name: 'PlusIcon', icon: <PlusIcon /> },
  { name: 'SidebarIcon', icon: <SidebarIcon open /> },
  { name: 'ThemeIcon', icon: <ThemeIcon variant="sun" /> },
  { name: 'TodayFocusIcon', icon: <TodayFocusIcon /> },
  { name: 'TodayIcon', icon: <TodayIcon /> },
  { name: 'TrashIcon', icon: <TrashIcon /> },
] as const

const UNITS = [
  { value: 'day', label: 'Day' },
  { value: 'hour', label: 'Hours' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
] as const

export function ComponentsExample() {
  const [checkedIcon, setCheckedIcon] = useState<string | null>(null)
  const [unit, setUnit] = useState('day')
  const [zoom, setZoom] = useState(100)

  const unitShortLabel = UNITS.find(({ value }) => value === unit)?.label.charAt(0)
  const unitProps = {
    value: unit,
    width: 'fitContent',
    onChange: (event: ChangeEvent<HTMLSelectElement>) => setUnit(event.target.value),
    children: UNITS.map(({ value, label }) => (
      <option
        key={value}
        value={value}
      >
        {label}
      </option>
    )),
  } as const

  return (
    <div className={styles.page}>
      <section>
        <h2 className={styles.title}>Icons</h2>
        <div className={styles.row}>
          {ICONS.map(({ name, icon }) => (
            <IconButton
              key={name}
              title={name}
              checked={checkedIcon === name}
              onClick={() => setCheckedIcon(checkedIcon === name ? null : name)}
            >
              {icon}
            </IconButton>
          ))}
        </div>
      </section>

      <section>
        <h2 className={styles.title}>Select</h2>
        <div className={styles.row}>
          <Select
            {...unitProps}
            title="Unit"
          />
          <Select
            {...unitProps}
            divider
            selectedLabel={unitShortLabel}
            title="Unit (short label)"
          />
          <Select
            {...unitProps}
            variant="open"
            title="Unit (open)"
          />
          <Select
            {...unitProps}
            variant="open"
            icon={<ChevronsUpDownIcon />}
            title="Unit (open, custom icon)"
          />
        </div>
      </section>

      <section>
        <h2 className={styles.title}>Zoom</h2>
        <div className={styles.row}>
          <GroupButton aria-label="Zoom">
            <Button
              variant="icon"
              title="Zoom out"
              onClick={() => setZoom(Math.max(zoom - 10, 10))}
            >
              −
            </Button>
            <Button
              variant="icon"
              title="Zoom in"
              onClick={() => setZoom(Math.min(zoom + 10, 200))}
            >
              +
            </Button>
          </GroupButton>
          {zoom}%
        </div>
      </section>
    </div>
  )
}
