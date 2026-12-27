import { ColorIndicator } from '@arktikum/components-react'

import styles from './GridExample.module.css'

const CATEGORIES = [
  { title: 'Backlog', color: '#94a3b8', tasks: ['Collect feedback', 'Plan next release'] },
  { title: 'In progress', color: '#8b5cf6', tasks: ['Implementation'] },
  { title: 'Review', color: '#f59e0b', tasks: ['API naming', 'Dark theme'] },
  { title: 'Done', color: '#22c55e', tasks: ['Research', 'Design', 'Prototype'] },
]

export function GridExample() {
  return (
    <div className={styles.grid}>
      {CATEGORIES.map(({ title, color, tasks }) => (
        <section
          key={title}
          className={styles.category}
        >
          <h2 className={styles.header}>
            <ColorIndicator color={color} />
            {title}
            <span className={styles.count}>{tasks.length}</span>
          </h2>
          <ul className={styles.tasks}>
            {tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
