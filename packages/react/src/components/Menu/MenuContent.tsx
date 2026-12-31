import type { KeyboardEvent, PointerEvent } from 'react'

import { useLayoutEffect, useRef } from 'react'

import type { PopoverProps } from '@/components/Popover/index.ts'

import { Popover } from '@/components/Popover/index.ts'
import { cx } from '@/utils/classNames.ts'

import styles from './Menu.module.css'
import { CloseMenuContext } from './MenuContext.ts'

export type MenuContentProps = Omit<PopoverProps, 'role'>

/**
 * Opened menu without a trigger, e.g. for a context menu: pass the position of the pointer as `anchor`.
 * The highlighted item is the focused one, for both the keyboard and the pointer.
 */
export function MenuContent({ className, onClose, onKeyDown, children, ...props }: MenuContentProps) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    // Opened with the keyboard
    if (ref.current?.matches(':focus-visible')) getItems(ref.current)[0]?.focus()
  }, [])

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)

    if (e.key === 'Tab') {
      onClose()
    } else {
      const items = getItems(e.currentTarget)
      const target = getNextItem(items, e.key)
      if (!target) return
      target.focus()
    }
    e.preventDefault()
    e.stopPropagation()
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const item = getItems(e.currentTarget).find((it) => it.contains(e.target as Node))
    const target = item ?? e.currentTarget
    target.focus({ preventScroll: true })
  }

  return (
    <Popover
      ref={ref}
      className={cx(styles.menu, className)}
      role="menu"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={(e) => e.currentTarget.focus({ preventScroll: true })}
      // The menu may be inside of a clickable element, e.g. a list item
      onClick={(e) => e.stopPropagation()}
      {...props}
    >
      <CloseMenuContext.Provider value={onClose}>{children}</CloseMenuContext.Provider>
    </Popover>
  )
}

function getItems(menu: HTMLElement): HTMLElement[] {
  return [...menu.querySelectorAll<HTMLElement>('[role="menuitem"]:not(:disabled)')]
}

function getNextItem(items: HTMLElement[], key: string): HTMLElement | undefined {
  const index = items.findIndex((item) => item === item.ownerDocument.activeElement)
  switch (key) {
    case 'ArrowDown':
      return items[(index + 1) % items.length]
    case 'ArrowUp':
      return items.at(Math.max(index, 0) - 1)
    case 'Home':
      return items[0]
    case 'End':
      return items.at(-1)
    default:
      return undefined
  }
}
