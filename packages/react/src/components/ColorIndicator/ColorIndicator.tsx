import type { CSSProperties, HTMLAttributes } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './ColorIndicator.module.css'

export interface ColorIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  color?: string
}

export function ColorIndicator({ className, color, style, ...props }: ColorIndicatorProps) {
  return (
    <span
      className={cx(styles.colorIndicator, color ? styles.colored : styles.neutral, className)}
      style={{ '--color-indicator-color': color, ...style } as CSSProperties}
      {...props}
    />
  )
}
