import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { forwardRef, useContext } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './Menu.module.css'
import { MenuContext } from './MenuContext.ts'

export interface MenuItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode
  /** Only shown, e.g. `⌘E`. Handling the keys is up to the app, because the item exists only in the opened menu. */
  shortcut?: string
  /** The menu stays open after a click, e.g. to choose several items */
  keepOpen?: boolean
}

export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(function MenuItem(
  { icon, shortcut, keepOpen = false, className, onClick, children, ...props },
  ref
) {
  const menu = useContext(MenuContext)

  return (
    <button
      ref={ref}
      className={cx(styles.item, className)}
      type="button"
      role="menuitem"
      tabIndex={-1}
      onClick={(e) => {
        onClick?.(e)
        if (!keepOpen) menu?.closeMenu()
      }}
      {...props}
    >
      {icon}
      {children}
      {shortcut && <kbd className={styles.shortcut}>{shortcut}</kbd>}
    </button>
  )
})
