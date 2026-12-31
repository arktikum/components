import {
  CollapseIcon,
  DotIndicator,
  EditIcon,
  EmptyPlaceholder,
  IconButton,
  List,
  ListHeader,
  ListItem,
  type ListItemId,
  MenuItem,
  Sidebar,
  TrashIcon,
} from '@arktikum/components-react'
import { type MouseEvent, useCallback, useState } from 'react'

import styles from './ListExample.module.css'

interface Category {
  title: string
  color: string
}

interface Task {
  id: number
  name: string
  category?: Category
}

const DONE: Category = { title: 'Done', color: '#22c55e' }
const IN_PROGRESS: Category = { title: 'In progress', color: '#8b5cf6' }

const INITIAL_TASKS: Task[] = [
  { id: 1, name: 'Research', category: DONE },
  { id: 2, name: 'Design', category: DONE },
  { id: 3, name: 'Implementation', category: IN_PROGRESS },
  { id: 4, name: 'Review' },
  { id: 5, name: 'Release' },
]

const noop = () => {}

interface ListExampleProps {
  initialTasks?: Task[]
  onCollapse: () => void
}

export function ListExample({ initialTasks = INITIAL_TASKS, onCollapse }: ListExampleProps) {
  const [tasks, setTasks] = useState(initialTasks)
  const [selectedId, setSelectedId] = useState<ListItemId | null>(null)
  const [editingId, setEditingId] = useState<ListItemId | null>(null)

  const handleAdd = useCallback(() => {
    setTasks((current) => {
      const nextId = current.reduce((max, task) => Math.max(max, task.id), 0) + 1
      return [...current, { id: nextId, name: `Task ${nextId}` }]
    })
  }, [])

  const handleSelect = useCallback((id: ListItemId) => {
    setSelectedId(id)
  }, [])

  const handleRename = useCallback((id: ListItemId, name: string) => {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, name } : task)))
    setEditingId(null)
  }, [])

  const handleCancelRename = useCallback(() => setEditingId(null), [])

  const handleDelete = (id: number) => setTasks((current) => current.filter((task) => task.id !== id))

  const handleNavigate = useCallback((id: ListItemId, e: MouseEvent) => {
    e.stopPropagation()
    window.location.hash = `task-${id}`
  }, [])

  return (
    <Sidebar
      className={styles.sidebar}
      variant="island"
    >
      <List
        header={
          <ListHeader
            title="Tasks"
            actions={
              <>
                <IconButton
                  onClick={handleAdd}
                  title="Add task"
                >
                  ＋
                </IconButton>
                <IconButton
                  onClick={onCollapse}
                  title="Collapse list"
                >
                  <CollapseIcon />
                </IconButton>
              </>
            }
          />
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
            icon={
              task.category && (
                <DotIndicator
                  color={task.category.color}
                  title={task.category.title}
                />
              )
            }
            menuItems={
              <>
                <MenuItem
                  icon={<EditIcon />}
                  onClick={() => setEditingId(task.id)}
                >
                  Rename
                </MenuItem>
                <MenuItem
                  icon={<TrashIcon />}
                  onClick={() => handleDelete(task.id)}
                >
                  Delete
                </MenuItem>
              </>
            }
            isSelected={selectedId === task.id}
            isEditing={editingId === task.id}
            isCollapsed={false}
            hasChildren={false}
            onClick={handleSelect}
            onNavigate={handleNavigate}
            onToggleCollapse={noop}
            onCommitEdit={handleRename}
            onCancelEdit={handleCancelRename}
          />
        )}
      />
    </Sidebar>
  )
}
