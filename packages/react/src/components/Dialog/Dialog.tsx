import type { KeyboardEvent, ReactNode, SyntheticEvent } from 'react'

import { useId, useLayoutEffect, useRef } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './Dialog.module.css'

export interface DialogProps {
  className?: string
  title: ReactNode
  children: ReactNode
  /** Called on Escape and on a click outside of the dialog */
  onClose: () => void
}

/** Modal dialog that is open while it is rendered. */
export function Dialog({ className, title, children, onClose }: DialogProps) {
  const titleId = useId()
  const ref = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  const handleCancel = (e: SyntheticEvent) => {
    e.preventDefault()
    onClose()
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    // Otherwise it could also close a popover with the dialog
    if (e.key === 'Escape') e.stopPropagation()
  }

  return (
    <dialog
      ref={ref}
      className={cx(styles.dialog, className)}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onKeyDown={handleKeyDown}
      onClick={(e) => {
        // The content covers the whole dialog, so only the backdrop is left
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className={styles.content}>
        <div
          id={titleId}
          className={styles.title}
        >
          {title}
        </div>
        {children}
      </div>
    </dialog>
  )
}
