import type { HTMLAttributes } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './GroupButton.module.css'

export interface GroupButtonProps extends HTMLAttributes<HTMLDivElement> {}

export function GroupButton({ className, children, ...props }: GroupButtonProps) {
  return (
    <div
      className={cx(styles.groupButton, className)}
      role="group"
      {...props}
    >
      {children}
    </div>
  )
}
