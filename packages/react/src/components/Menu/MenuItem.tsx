import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { useContext } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './Menu.module.css'
import { CloseMenuContext } from './MenuContext.ts'

export interface MenuItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode
}

export function MenuItem({ icon, className, onClick, children, ...props }: MenuItemProps) {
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
      onPointerMove={(e) => e.currentTarget.focus({ preventScroll: true })}
      {...props}
    >
      {icon}
      {children}
    </button>
  )
}
