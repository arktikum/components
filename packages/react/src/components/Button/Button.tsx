import type { ButtonHTMLAttributes } from 'react'

import styles from './Button.module.css'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'link' | 'icon'
}

export function Button({ className, type = 'button', variant, ...props }: ButtonProps) {
  const variantClass = variant ? (variant === 'icon' ? styles.icon : styles.link) : undefined
  const classes = [styles.button, variantClass, className].filter(Boolean).join(' ')

  return (
    <button
      className={classes}
      type={type}
      {...props}
    />
  )
}
