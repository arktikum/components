import type { TextareaHTMLAttributes } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './Input.module.css'

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cx(styles.input, className)}
      {...props}
    />
  )
}
