import { ExpandIcon, List, ListItem, type ListItemId } from '@arktikum/components-react'
import { useCallback, useState } from 'react'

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

export function ListExample() {
  const [tasks, setTasks] = useState(INITIAL_TASKS)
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
        <button
          className={styles.addButton}
          type="button"
          onClick={handleAdd}
          title="Add task"
        >
          ＋
        </button>
      }
      items={tasks}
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
          onToggleCollapse={noop}
          onCommitEdit={noop}
          onCancelEdit={noop}
        />
      )}
    />
  )
}
