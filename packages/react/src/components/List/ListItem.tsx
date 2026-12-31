import type { FocusEvent, KeyboardEvent, MouseEvent, ReactNode } from 'react'

import { memo, useCallback, useEffect, useRef, useState } from 'react'

import type { ListItemId } from './List.tsx'
import type { ListItemBaseProps } from './ListItemBase.tsx'

import styles from './ListItem.module.css'
import { ListItemBase } from './ListItemBase.tsx'
import { ListItemMenu } from './ListItemMenu.tsx'

export interface ListItemProps extends Omit<ListItemBaseProps, 'trailing'> {
  name?: string
  icon?: ReactNode
  /** `MenuItem`s of the menu whose button replaces `icon` while the row is hovered. */
  menuItems?: ReactNode
  /** Rendered between `name` and `icon`, for example `ListItemColumn`s. */
  children?: ReactNode
  isEditing: boolean
  /**
   * When provided, `name` is rendered as a link that calls this on click.
   * The click also bubbles to `onClick`; call `e.stopPropagation()` to prevent it.
   */
  onNavigate?: (id: ListItemId, e: MouseEvent) => void
  onCommitEdit: (id: ListItemId, value: string) => void
  onCancelEdit: (id: ListItemId) => void
}

export const ListItem = memo(function ListItem({
  name,
  icon,
  menuItems,
  children,
  isEditing,
  onNavigate,
  onCommitEdit,
  onCancelEdit,
  draggable,
  ...baseProps
}: ListItemProps) {
  const { id } = baseProps
  const inputRef = useRef<HTMLInputElement>(null)
  const [editValue, setEditValue] = useState(name ?? '')

  useEffect(() => {
    if (isEditing) {
      setEditValue(name ?? '')
      requestAnimationFrame(() => {
        inputRef.current?.focus()
        inputRef.current?.select()
      })
    }
  }, [isEditing, name])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        onCommitEdit(id, (e.target as HTMLInputElement).value)
      } else if (e.key === 'Escape') {
        e.preventDefault()
        onCancelEdit(id)
      }
    },
    [id, onCommitEdit, onCancelEdit]
  )

  const handleBlur = useCallback(
    (e: FocusEvent<HTMLInputElement>) => {
      onCommitEdit(id, e.target.value)
    },
    [id, onCommitEdit]
  )

  const hasMenu = menuItems !== undefined && !isEditing
  const iconWithMenu = hasMenu ? (
    <>
      <span className={styles.replaceableIcon}>{icon}</span>
      <ListItemMenu label={name}>{menuItems}</ListItemMenu>
    </>
  ) : (
    icon
  )

  const trailing =
    children !== undefined || hasMenu ? (
      <>
        {children}
        <span className={styles.icon}>{iconWithMenu}</span>
      </>
    ) : (
      !isEditing && icon
    )

  return (
    <ListItemBase
      {...baseProps}
      draggable={draggable === true && !isEditing}
      trailing={trailing}
    >
      {isEditing ? (
        <input
          ref={inputRef}
          className={styles.editInput}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
        />
      ) : (
        <span className={styles.name}>
          {onNavigate ? (
            <button
              className={styles.nameLink}
              type="button"
              role="link"
              onClick={(e) => onNavigate(id, e)}
            >
              {name}
            </button>
          ) : (
            name
          )}
        </span>
      )}
    </ListItemBase>
  )
})
