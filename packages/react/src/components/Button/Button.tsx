import type { ButtonHTMLAttributes } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './Button.module.css'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'link' | 'icon'
}

export function Button({ className, type = 'button', variant, ...props }: ButtonProps) {
  return (
    <button
      className={cx(styles.button, variant && styles[variant], className)}
      type={type}
      {...props}
    />
  )
}
