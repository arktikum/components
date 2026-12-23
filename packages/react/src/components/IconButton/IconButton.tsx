import type { ButtonHTMLAttributes } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './IconButton.module.css'

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  checked?: boolean
}

export function IconButton({ checked, className, type = 'button', ...props }: IconButtonProps) {
  return (
    <button
      className={cx(styles.iconButton, checked && styles.checked, className)}
      aria-pressed={checked}
      type={type}
      {...props}
    />
  )
}
