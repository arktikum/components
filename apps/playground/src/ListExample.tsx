import { EmptyPlaceholder, ExpandIcon, IconButton, List, ListItem, type ListItemId } from '@arktikum/components-react'
import { type MouseEvent, useCallback, useState } from 'react'

import styles from './ListExample.module.css'

interface Task {
  id: number
  name: string
}

const INITIAL_TASKS: Task[] = [
  { id: 1, name: 'Research' },
  { id: 2, name: 'Design' },
  { id: 3, name: 'Implementation' },
  { id: 4, name: 'Review' },
  { id: 5, name: 'Release' },
]

const noop = () => {}

interface ListExampleProps {
  initialTasks?: Task[]
}

export function ListExample({ initialTasks = INITIAL_TASKS }: ListExampleProps) {
  const [tasks, setTasks] = useState(initialTasks)
  const [selectedId, setSelectedId] = useState<ListItemId | null>(null)
  const [collapsed, setCollapsed] = useState(false)

  const handleAdd = useCallback(() => {
    setTasks((current) => {
      const nextId = current.reduce((max, task) => Math.max(max, task.id), 0) + 1
      return [...current, { id: nextId, name: `Task ${nextId}` }]
    })
  }, [])

  const handleSelect = useCallback((id: ListItemId) => {
    setSelectedId(id)
  }, [])

  const handleNavigate = useCallback((id: ListItemId, e: MouseEvent) => {
    e.stopPropagation()
    window.location.hash = `task-${id}`
  }, [])

  const handleCollapse = useCallback(() => setCollapsed(true), [])
  const handleExpand = useCallback(() => setCollapsed(false), [])

  if (collapsed) {
    return (
      <button
        className={styles.expandButton}
        type="button"
        onClick={handleExpand}
        title="Expand list"
      >
        <ExpandIcon />
        <span>Tasks</span>
      </button>
    )
  }

  return (
    <List
      className={styles.list}
      title="Tasks"
      collapsible
      collapsed={collapsed}
      variant="island"
      onCollapse={handleCollapse}
      headerActions={
        <IconButton
          onClick={handleAdd}
          title="Add task"
        >
          ＋
        </IconButton>
      }
      items={tasks}
      emptyPlaceholder={
        <EmptyPlaceholder title="No tasks">Create .md files in the project folder to see tasks</EmptyPlaceholder>
      }
      getItemId={(task) => task.id}
      renderItem={(task) => (
        <ListItem
          id={task.id}
          level={0}
          name={task.name}
          isSelected={selectedId === task.id}
          isEditing={false}
          isCollapsed={false}
          hasChildren={false}
          onClick={handleSelect}
          onNavigate={handleNavigate}
          onToggleCollapse={noop}
          onCommitEdit={noop}
          onCancelEdit={noop}
        />
      )}
    />
  )
}
