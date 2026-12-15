import type { HTMLAttributes } from 'react'

import styles from './Title.module.css'

export interface TitleProps extends HTMLAttributes<HTMLHeadingElement> {}

export function Title({ className, children, ...props }: TitleProps) {
  const classes = [styles.title, className].filter(Boolean).join(' ')

  return (
    <h1
      className={classes}
      {...props}
    >
      {children}
    </h1>
  )
}
