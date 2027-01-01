import type { ReactNode } from 'react'

import { useLayoutEffect, useRef } from 'react'

import styles from './Toast.module.css'

interface ToastListProps {
  children: ReactNode
}

/** Above everything that is already open, also a dialog */
export function ToastList({ children }: ToastListProps) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const list = ref.current
    if (!list) return

    list.popover = 'manual'
    list.showPopover()
    return () => list.hidePopover()
  }, [])

  return (
    <div
      ref={ref}
      className={styles.list}
      data-theme="dark"
    >
      {children}
    </div>
  )
}
