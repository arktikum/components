import type { HTMLAttributes } from 'react'

import styles from './Layout.module.css'

export interface LayoutProps extends HTMLAttributes<HTMLDivElement> {}

export function Layout({ className, children, ...props }: LayoutProps) {
  const classes = [styles.layout, className].filter(Boolean).join(' ')

  return (
    <div
      className={classes}
      {...props}
    >
      {children}
    </div>
  )
}
