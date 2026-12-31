import {
  DotIndicator,
  List,
  ListHeader,
  ListHeaderColumn,
  ListItem,
  ListItemColumn,
  type ListItemId,
  Sidebar,
} from '@arktikum/components-react'
import { useState } from 'react'

import styles from './ListExample.module.css'

interface Task {
  id: number
  name: string
  level: number
  start: string
  end: string
  progress: number
  color?: string
}

const TASKS: Task[] = [
  { id: 1, name: 'Website redesign', level: 0, start: 'Jan 8', end: 'Mar 1', progress: 60 },
  { id: 2, name: 'Planning', level: 1, start: 'Jan 8', end: 'Jan 26', progress: 100 },
  { id: 3, name: 'Research', level: 2, start: 'Jan 8', end: 'Jan 12', progress: 100, color: '#22c55e' },
  { id: 4, name: 'Design', level: 2, start: 'Jan 15', end: 'Jan 26', progress: 100, color: '#22c55e' },
  { id: 5, name: 'Implementation', level: 1, start: 'Jan 29', end: 'Feb 23', progress: 40, color: '#8b5cf6' },
  { id: 6, name: 'Review', level: 1, start: 'Feb 26', end: 'Mar 1', progress: 0 },
]

const COLUMN_WIDTHS = { start: 64, end: '18%', progress: '0.4fr' } as const

const noop = () => {}

export function ListColumnsExample() {
  const [selectedId, setSelectedId] = useState<ListItemId | null>(null)

  return (
    <Sidebar
      className={styles.sidebar}
      variant="island"
      width={420}
    >
      <List
        header={
          <ListHeader>
            <ListHeaderColumn width={COLUMN_WIDTHS.start}>Start</ListHeaderColumn>
            <ListHeaderColumn width={COLUMN_WIDTHS.end}>End</ListHeaderColumn>
            <ListHeaderColumn width={COLUMN_WIDTHS.progress}>Progress</ListHeaderColumn>
          </ListHeader>
        }
        items={TASKS}
        getItemId={(task) => task.id}
        renderItem={(task, index) => (
          <ListItem
            id={task.id}
            level={task.level}
            name={task.name}
            icon={task.color && <DotIndicator color={task.color} />}
            isSelected={selectedId === task.id}
            isEditing={false}
            isCollapsed={false}
            hasChildren={(TASKS[index + 1]?.level ?? 0) > task.level}
            onClick={setSelectedId}
            onToggleCollapse={noop}
            onCommitEdit={noop}
            onCancelEdit={noop}
          >
            <ListItemColumn width={COLUMN_WIDTHS.start}>{task.start}</ListItemColumn>
            <ListItemColumn width={COLUMN_WIDTHS.end}>{task.end}</ListItemColumn>
            <ListItemColumn width={COLUMN_WIDTHS.progress}>{task.progress}%</ListItemColumn>
          </ListItem>
        )}
      />
    </Sidebar>
  )
}
