import type { HTMLAttributes } from 'react'

import styles from './FloatingToolbar.module.css'

function cx(...classes: Array<string | undefined>) {
  return classes.filter(Boolean).join(' ')
}

export interface FloatingToolbarProps extends HTMLAttributes<HTMLDivElement> {}

export function FloatingToolbar({ className, children, ...props }: FloatingToolbarProps) {
  return (
    <div
      className={cx(styles.floatingToolbar, className)}
      data-theme="dark"
      {...props}
    >
      {children}
    </div>
  )
}

export interface FloatingToolbarSectionProps extends HTMLAttributes<HTMLDivElement> {}

export function FloatingToolbarSection({ className, children, ...props }: FloatingToolbarSectionProps) {
  return (
    <div
      className={cx(styles.section, className)}
      {...props}
    >
      {children}
    </div>
  )
}

export interface FloatingToolbarDividerProps extends HTMLAttributes<HTMLSpanElement> {}

export function FloatingToolbarDivider({ className, ...props }: FloatingToolbarDividerProps) {
  return (
    <span
      className={cx(styles.divider, className)}
      {...props}
    />
  )
}

export interface FloatingToolbarFieldProps extends HTMLAttributes<HTMLDivElement> {
  label: string
}

export function FloatingToolbarField({ label, className, children, ...props }: FloatingToolbarFieldProps) {
  return (
    <div
      className={cx(styles.field, className)}
      {...props}
    >
      <span className={styles.fieldLabel}>{label}</span>
      {children}
    </div>
  )
}

export interface FloatingToolbarFieldValueProps extends HTMLAttributes<HTMLSpanElement> {}

export function FloatingToolbarFieldValue({ className, children, ...props }: FloatingToolbarFieldValueProps) {
  return (
    <span
      className={cx(styles.fieldValue, className)}
      {...props}
    >
      {children}
    </span>
  )
}

export interface FloatingToolbarIconGroupProps extends HTMLAttributes<HTMLSpanElement> {}

export function FloatingToolbarIconGroup({ className, children, ...props }: FloatingToolbarIconGroupProps) {
  return (
    <span
      className={cx(styles.iconGroup, className)}
      {...props}
    >
      {children}
    </span>
  )
}
