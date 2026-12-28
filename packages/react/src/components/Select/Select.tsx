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

/** `open` — no border or background until hovered */
export type SelectVariant = 'open'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  variant?: SelectVariant
  width?: SelectWidth
  divider?: boolean
  selectedLabel?: ReactNode
  /** Replaces the default chevron, e.g. with `<ChevronsUpDownIcon />` */
  icon?: ReactNode
}

function DefaultIcon() {
  return (
    <svg
      width="8"
      height="5"
      viewBox="0 0 10 6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 1l4 4 4-4" />
    </svg>
  )
}

export function Select({
  className,
  children,
  variant,
  width = 'default',
  divider = false,
  selectedLabel,
  icon = <DefaultIcon />,
  ...props
}: SelectProps) {
  const isFixed = typeof width === 'number'
  const hasSelectedLabel = selectedLabel !== undefined
  const widthClass = isFixed ? styles.fixed : styles[width]

  return (
    <span
      className={cx(styles.wrap, widthClass, divider && styles.withDivider, variant && styles[variant])}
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
      <span
        className={styles.icon}
        aria-hidden="true"
      >
        {icon}
      </span>
    </span>
  )
}
