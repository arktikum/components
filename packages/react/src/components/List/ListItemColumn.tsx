import { cx } from '@/utils/classNames.ts'

import type { ListColumnProps } from './ListColumn.tsx'

import { ListColumn } from './ListColumn.tsx'
import styles from './ListItemColumn.module.css'

export type ListItemColumnProps = ListColumnProps

export function ListItemColumn({ className, ...props }: ListItemColumnProps) {
  return (
    <ListColumn
      className={cx(styles.column, className)}
      {...props}
    />
  )
}
