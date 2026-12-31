import type { ReactNode } from 'react'

import styles from './Form.module.css'

export interface FormRowProps {
  /** Without a label, the value stays in its column */
  label?: ReactNode
  /** Id of the control that gets the focus after a click on the label */
  htmlFor?: string
  children: ReactNode
}

/** Label and value in a `FormLayout`. */
export function FormRow({ label, htmlFor, children }: FormRowProps) {
  return (
    <div className={styles.row}>
      {htmlFor === undefined ? (
        <span className={styles.label}>{label}</span>
      ) : (
        <label
          className={styles.label}
          htmlFor={htmlFor}
        >
          {label}
        </label>
      )}
      <div className={styles.value}>{children}</div>
    </div>
  )
}
