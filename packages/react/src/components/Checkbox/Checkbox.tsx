import type { CSSProperties, InputHTMLAttributes } from 'react'

import { DotIndicator } from '@/components/DotIndicator/index.ts'
import { cx } from '@/utils/classNames.ts'

import styles from './Checkbox.module.css'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** `--ark-checkbox-color` of the theme by default */
  color?: string
  /** Shows a `DotIndicator` at the right side */
  indicatorColor?: string
}

export function Checkbox({ children, className, color, indicatorColor, style, ...props }: CheckboxProps) {
  return (
    <label
      className={cx(styles.root, className)}
      style={{ '--checkbox-color': color, ...style } as CSSProperties}
    >
      <input
        type="checkbox"
        className={styles.checkbox}
        {...props}
      />
      {children && <span className={styles.label}>{children}</span>}
      {indicatorColor && (
        <DotIndicator
          className={styles.indicator}
          color={indicatorColor}
        />
      )}
    </label>
  )
}
