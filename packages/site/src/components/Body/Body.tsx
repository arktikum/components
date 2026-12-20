import type { HTMLAttributes } from 'react'

import styles from './Body.module.css'

export interface BodyProps extends HTMLAttributes<HTMLDivElement> {}

export function Body({ className, children, ...props }: BodyProps) {
  const classes = [styles.body, className].filter(Boolean).join(' ')

  return (
    <div
      className={classes}
      {...props}
    >
      {children}
    </div>
  )
}
