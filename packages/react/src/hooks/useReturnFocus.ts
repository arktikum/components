import type { RefObject } from 'react'

import { useLayoutEffect, useRef } from 'react'

/** When a focused element is removed, returns the focus to where it was before, or to `fallback` if it wasn't anywhere */
export function useReturnFocus(ref: RefObject<HTMLElement>, fallback: HTMLElement | null): void {
  const fallbackRef = useRef(fallback)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return

    const { ownerDocument } = element
    const opener = ownerDocument.activeElement as HTMLElement | null
    // An input with `autoFocus` already has the focus at this moment
    const hasOpener = opener !== null && opener !== ownerDocument.body && !element.contains(opener)
    const target = hasOpener ? opener : fallbackRef.current

    return () => {
      if (element.contains(ownerDocument.activeElement)) target?.focus({ preventScroll: true })
    }
  }, [ref])
}
