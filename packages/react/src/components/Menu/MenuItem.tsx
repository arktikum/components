import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { useContext } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './Menu.module.css'
import { CloseMenuContext } from './MenuContext.ts'

export interface MenuItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode
  /** Only shown, e.g. `⌘E`. Handling the keys is up to the app, because the item exists only in the opened menu. */
  shortcut?: string
}

export function MenuItem({ icon, shortcut, className, onClick, children, ...props }: MenuItemProps) {
  const closeMenu = useContext(CloseMenuContext)

  return (
    <button
      className={cx(styles.item, className)}
      type="button"
      role="menuitem"
      tabIndex={-1}
      onClick={(e) => {
        onClick?.(e)
        closeMenu()
      }}
      {...props}
    >
      {icon}
      {children}
      {shortcut && <kbd className={styles.shortcut}>{shortcut}</kbd>}
    </button>
  )
}
