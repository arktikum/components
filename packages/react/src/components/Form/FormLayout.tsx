import type { HTMLAttributes } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './Form.module.css'

/** Two columns for `FormRow`s. The first one is as wide as the longest label. */
export function FormLayout({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cx(styles.layout, className)}
      {...props}
    />
  )
}
