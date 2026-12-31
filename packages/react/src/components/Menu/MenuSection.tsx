import type { ReactNode } from 'react'

import styles from './Menu.module.css'

export interface MenuSectionProps {
  title?: string
  children: ReactNode
}

export function MenuSection({ title, children }: MenuSectionProps) {
  return (
    <div
      className={styles.section}
      role="group"
      aria-label={title}
    >
      {title && <div className={styles.sectionTitle}>{title}</div>}
      {children}
    </div>
  )
}
