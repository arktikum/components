import type { ReactNode } from 'react'

import { useCallback, useRef, useState } from 'react'

import type { ShowToast, ToastOptions } from './useToast.ts'

import { Toast } from './Toast.tsx'
import { ToastList } from './ToastList.tsx'
import { ToastContext } from './useToast.ts'

const MAX_VISIBLE_TOASTS = 2

interface ToastItem extends ToastOptions {
  id: number
  message: ReactNode
}

export interface ToastProviderProps {
  /** How long a toast is shown, in milliseconds */
  timeout?: number
  children: ReactNode
}

/** Shows the toasts of `useToast()`. When there are too many, the new ones wait for their turn. */
export function ToastProvider({ timeout = 5000, children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<readonly ToastItem[]>([])
  const nextIdRef = useRef(0)

  const showToast = useCallback<ShowToast>((message, options) => {
    const toast = { ...options, id: nextIdRef.current++, message }
    setToasts((current) => (current.some((item) => item.message === message) ? current : [...current, toast]))
  }, [])

  const closeToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toasts.length > 0 && (
        <ToastList>
          {toasts.slice(0, MAX_VISIBLE_TOASTS).map((toast) => (
            <Toast
              key={toast.id}
              id={toast.id}
              variant={toast.variant}
              timeout={toast.timeout ?? timeout}
              onClose={closeToast}
            >
              {toast.message}
            </Toast>
          ))}
        </ToastList>
      )}
    </ToastContext.Provider>
  )
}
