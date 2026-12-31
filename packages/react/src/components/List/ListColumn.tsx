import type { CSSProperties, HTMLAttributes } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './ListColumn.module.css'

/**
 * - `number` — fixed width in px
 * - `%` — part of the row width
 * - `fr` — part of the free space, which is shared with the name (`1fr`)
 */
export type ListColumnWidth = number | `${number}%` | `${number}fr`

export interface ListColumnProps extends HTMLAttributes<HTMLDivElement> {
  width: ListColumnWidth
}

/** Layout shared by the columns of the header and the rows, so that they are aligned. */
export function ListColumn({ width, className, style, ...props }: ListColumnProps) {
  return (
    <div
      className={cx(styles.column, className)}
      style={{ ...getWidthStyle(width), ...style }}
      {...props}
    />
  )
}

function getWidthStyle(width: ListColumnWidth): CSSProperties {
  if (typeof width === 'string' && width.endsWith('fr')) {
    return { flex: `${parseFloat(width)} 1 0` }
  }
  return { width }
}
