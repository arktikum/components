import type { PointerEvent, ReactNode } from 'react'

import { useEffect, useRef, useState } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './Sidebar.module.css'

export interface SidebarProps {
  className?: string
  /** Where the sidebar is, it is resized by the opposite edge */
  side?: 'left' | 'right'
  variant?: 'island' | 'default'
  minWidth?: number
  maxWidth?: number
  /** Called when the user finishes resizing. */
  onWidthChange?: (width: number) => void
  /**
   * Optional width in pixels. When provided it overrides the default CSS
   * width and acts as the initial width (updates are kept in sync, so it can
   * be used as a controlled value via `onWidthChange`).
   */
  width?: number
  children?: ReactNode
}

/** Panel with a width that can be changed by dragging its inner edge. */
export function Sidebar({
  className,
  side = 'left',
  variant = 'default',
  minWidth = 160,
  maxWidth = 600,
  onWidthChange,
  width: widthProp,
  children,
}: SidebarProps) {
  const sidebarRef = useRef<HTMLDivElement>(null)
  const resizeDragRef = useRef<{ startX: number; startWidth: number } | null>(null)
  const [width, setWidth] = useState(widthProp)

  // Keep the internal width in sync when the caller controls it.
  useEffect(() => {
    if (widthProp !== undefined) {
      setWidth(widthProp)
    }
  }, [widthProp])

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const el = sidebarRef.current
    if (!el) return

    e.preventDefault()
    resizeDragRef.current = {
      startX: e.clientX,
      startWidth: el.getBoundingClientRect().width,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const resize = (e: PointerEvent<HTMLDivElement>) => {
    const drag = resizeDragRef.current
    if (!drag) return

    const offset = side === 'left' ? e.clientX - drag.startX : drag.startX - e.clientX
    const next = Math.min(maxWidth, Math.max(minWidth, drag.startWidth + offset))
    setWidth(next)
    return next
  }

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const next = resize(e)
    resizeDragRef.current = null
    if (next !== undefined) {
      onWidthChange?.(next)
    }
    e.currentTarget.releasePointerCapture(e.pointerId)
  }

  return (
    <div
      ref={sidebarRef}
      className={cx(styles.sidebar, styles[side], variant === 'island' && styles.island, className)}
      style={width !== undefined ? { width, minWidth: width } : undefined}
    >
      <div className={styles.content}>{children}</div>
      <div
        className={styles.resizeHandle}
        onPointerDown={handlePointerDown}
        onPointerMove={resize}
        onPointerUp={handlePointerUp}
      />
    </div>
  )
}
