import type { HTMLAttributes, ReactNode } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './EmptyPlaceholder.module.css'

export interface EmptyPlaceholderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode
}

export function EmptyPlaceholder({ className, title, children, ...props }: EmptyPlaceholderProps) {
  return (
    <div
      className={cx(styles.emptyPlaceholder, className)}
      {...props}
    >
      {title ? <div className={styles.title}>{title}</div> : null}
      {children ? <div className={styles.text}>{children}</div> : null}
    </div>
  )
}
