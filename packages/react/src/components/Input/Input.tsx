import type { InputHTMLAttributes } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './Input.module.css'

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cx(styles.input, className)}
      {...props}
    />
  )
}
