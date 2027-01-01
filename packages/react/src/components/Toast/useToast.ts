import type { ReactNode } from 'react'

import { createContext, useContext } from 'react'

export interface ToastOptions {
  variant?: 'info' | 'error'
  /** In milliseconds, the one of the `ToastProvider` by default */
  timeout?: number
}

export type ShowToast = (message: ReactNode, options?: ToastOptions) => void

export const ToastContext = createContext<ShowToast | null>(null)

/** Returns a function that shows a toast. It stays the same between renders. */
export function useToast(): ShowToast {
  const showToast = useContext(ToastContext)
  if (!showToast) throw new Error('useToast() must be used inside of a ToastProvider')
  return showToast
}
