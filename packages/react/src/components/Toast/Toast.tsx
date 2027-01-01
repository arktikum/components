import type { ReactNode } from 'react'

import { useEffect } from 'react'

import { IconButton } from '@/components/IconButton/index.ts'
import { AlertIcon } from '@/components/icons/AlertIcon.tsx'
import { CloseIcon } from '@/components/icons/CloseIcon.tsx'

import type { ToastOptions } from './useToast.ts'

import styles from './Toast.module.css'

interface ToastProps extends Required<Pick<ToastOptions, 'timeout'>> {
  id: number
  variant?: ToastOptions['variant']
  children: ReactNode
  onClose: (id: number) => void
}

export function Toast({ id, variant = 'info', timeout, children, onClose }: ToastProps) {
  const isError = variant === 'error'

  useEffect(() => {
    const timer = setTimeout(() => onClose(id), timeout)
    return () => clearTimeout(timer)
  }, [id, timeout, onClose])

  return (
    <div
      className={styles.toast}
      role={isError ? 'alert' : 'status'}
    >
      {isError && <AlertIcon className={styles.errorIcon} />}
      <div className={styles.message}>{children}</div>
      <IconButton
        title="Close"
        onClick={() => onClose(id)}
      >
        <CloseIcon />
      </IconButton>
    </div>
  )
}
