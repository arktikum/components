import type { CSSProperties, HTMLAttributes } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './DotIndicator.module.css'

export interface DotIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  color: string
}

export function DotIndicator({ className, color, style, ...props }: DotIndicatorProps) {
  return (
    <span
      className={cx(styles.dotIndicator, className)}
      style={{ '--dot-indicator-color': color, ...style } as CSSProperties}
      {...props}
    />
  )
}
