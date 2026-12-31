import type { ReactNode } from 'react'

import styles from './ListHeader.module.css'

export interface ListHeaderProps {
  title?: ReactNode
  /** Buttons at the right side of the title, for example "add" or "collapse". */
  actions?: ReactNode
  /** `ListHeaderColumn`s with the same widths as the columns of the rows, rendered below the title. */
  children?: ReactNode
}

/** The height is always the same, even without the title, actions and columns. */
export function ListHeader({ title, actions, children }: ListHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.top}>
        {title !== undefined && <span className={styles.title}>{title}</span>}
        {actions !== undefined && <div className={styles.actions}>{actions}</div>}
      </div>
      {children !== undefined && <div className={styles.columns}>{children}</div>}
    </div>
  )
}
