import type { ButtonHTMLAttributes } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './IconButton.module.css'

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {}

export function IconButton({ className, type = 'button', ...props }: IconButtonProps) {
  return (
    <button
      className={cx(styles.iconButton, className)}
      type={type}
      {...props}
    />
  )
}
