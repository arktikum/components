import type { ReactNode, SelectHTMLAttributes } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './Select.module.css'

/**
 * - `default` — grows to fill the free space of a flex parent
 * - `fullWidth` — 100% of the parent width
 * - `fitContent` — fits the selected option; browsers without `field-sizing` fit the longest option
 * - `number` — fixed width in px
 */
export type SelectWidth = 'default' | 'fullWidth' | 'fitContent' | number

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  width?: SelectWidth
  /** Draws a line between the selected value and the chevron */
  divider?: boolean
  /** Shown instead of the selected option's text; the option list is not affected */
  selectedLabel?: ReactNode
}

export function Select({
  className,
  children,
  width = 'default',
  divider = false,
  selectedLabel,
  ...props
}: SelectProps) {
  const isFixed = typeof width === 'number'
  const hasSelectedLabel = selectedLabel !== undefined
  const widthClass = isFixed ? styles.fixed : styles[width]

  return (
    <span
      className={cx(styles.wrap, widthClass, divider && styles.withDivider)}
      style={isFixed ? { width } : undefined}
    >
      {hasSelectedLabel ? (
        <span
          className={styles.selectedLabel}
          aria-hidden="true"
        >
          {selectedLabel}
        </span>
      ) : null}
      <select
        className={cx(styles.select, hasSelectedLabel && styles.overlay, className)}
        {...props}
      >
        {children}
      </select>
    </span>
  )
}
