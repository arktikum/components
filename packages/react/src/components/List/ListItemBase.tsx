import type { DragEvent, MouseEvent, ReactNode } from 'react'

import { ChevronIcon } from '@/components/icons/index.ts'
import { cx } from '@/utils/classNames.ts'

import type { ListDropPosition, ListItemId } from './List.tsx'

import styles from './ListItem.module.css'

export interface ListItemBaseProps {
  id: ListItemId
  level: number
  y?: number
  isSelected: boolean
  isCollapsed: boolean
  hasChildren: boolean
  dropPosition?: ListDropPosition | null
  children?: ReactNode
  /** Rendered at the right side. Unlike `children`, its position doesn't depend on `level`. */
  trailing?: ReactNode
  onClick: (id: ListItemId, e: MouseEvent) => void
  onToggleCollapse: (id: ListItemId, e: MouseEvent) => void
  draggable?: boolean
  onDragStart?: (id: ListItemId, e: DragEvent<HTMLDivElement>) => void
  onDragOver?: (id: ListItemId, e: DragEvent<HTMLDivElement>) => void
  onDrop?: (id: ListItemId, e: DragEvent<HTMLDivElement>) => void
  onDragEnd?: () => void
}

/** Row without its own content: `children` are rendered after the expand button. */
export function ListItemBase({
  id,
  level,
  y,
  isSelected,
  isCollapsed,
  hasChildren,
  dropPosition,
  children,
  trailing,
  onClick,
  onToggleCollapse,
  draggable = false,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
}: ListItemBaseProps) {
  return (
    <div
      className={cx(
        styles.row,
        isSelected && styles.selected,
        dropPosition === 'before' && styles.dropBefore,
        dropPosition === 'after' && styles.dropAfter,
        dropPosition === 'inside' && styles.dropInside
      )}
      style={y !== undefined ? { position: 'absolute', top: y, left: 0, right: 0 } : undefined}
      draggable={draggable}
      onDragStart={(e) => onDragStart?.(id, e)}
      onDragOver={(e) => onDragOver?.(id, e)}
      onDrop={(e) => onDrop?.(id, e)}
      onDragEnd={onDragEnd}
      onClick={(e) => onClick(id, e)}
    >
      <div className={styles.content}>
        <div className={styles.main}>
          <button
            className={cx(styles.expandButton, !hasChildren && styles.hidden, isCollapsed && styles.collapsed)}
            style={{ marginLeft: level * 20 }}
            onClick={(e) => onToggleCollapse(id, e)}
            tabIndex={-1}
          >
            <ChevronIcon className={styles.chevron} />
          </button>
          {children}
        </div>
        {trailing}
      </div>
    </div>
  )
}
