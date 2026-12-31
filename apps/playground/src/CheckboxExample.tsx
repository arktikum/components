import { Checkbox, CollapseIcon, IconButton, List, ListHeader, Sidebar } from '@arktikum/components-react'
import { useState } from 'react'

import styles from './CheckboxExample.module.css'

interface Option {
  id: string
  title: string
  color?: string
  indicatorColor?: string
}

interface OptionGroup {
  title: string
  options: Option[]
}

const GROUPS: OptionGroup[] = [
  {
    title: 'Categories',
    options: [
      { id: 'work', title: 'Work', color: '#3b82f6' },
      { id: 'personal', title: 'Personal', color: '#8b5cf6' },
      { id: 'family', title: 'Family', color: '#10b981' },
      { id: 'travel', title: 'Travel and everything that has to be booked for it', color: '#f59e0b' },
    ],
  },
  {
    title: 'With indicators',
    options: [
      { id: 'todo', title: 'To Do', indicatorColor: '#8b8b8b' },
      { id: 'in-progress', title: 'In Progress', indicatorColor: '#8b5cf6' },
      { id: 'done', title: 'Done', indicatorColor: '#10b981' },
    ],
  },
]

interface CheckboxExampleProps {
  onCollapse: () => void
}

/** Checkboxes like in the sidebar of the calendar */
export function CheckboxExample({ onCollapse }: CheckboxExampleProps) {
  const [uncheckedIds, setUncheckedIds] = useState<readonly string[]>(['family', 'done'])

  const setChecked = (id: string, checked: boolean) =>
    setUncheckedIds((current) => (checked ? current.filter((uncheckedId) => uncheckedId !== id) : [...current, id]))

  return (
    <Sidebar
      className={styles.sidebar}
      variant="island"
    >
      <List
        header={
          <ListHeader
            title="Calendar"
            actions={
              <IconButton
                onClick={onCollapse}
                title="Collapse list"
              >
                <CollapseIcon />
              </IconButton>
            }
          />
        }
        items={GROUPS}
        getItemId={(group) => group.title}
        renderItem={(group) => (
          <div className={styles.group}>
            <div className={styles.title}>{group.title}</div>
            {group.options.map(({ id, title, color, indicatorColor }) => (
              <Checkbox
                key={id}
                className={styles.option}
                color={color}
                indicatorColor={indicatorColor}
                checked={!uncheckedIds.includes(id)}
                onChange={(event) => setChecked(id, event.target.checked)}
              >
                {title}
              </Checkbox>
            ))}
          </div>
        )}
      />
    </Sidebar>
  )
}
