import type { KeyboardEvent, PointerEvent } from 'react'

import { useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'

import type { PopoverProps } from '@/components/Popover/index.ts'

import { Popover } from '@/components/Popover/index.ts'
import { cx } from '@/utils/classNames.ts'

import styles from './Menu.module.css'
import { MenuContext } from './MenuContext.ts'

/** In milliseconds. The pointer may cross other items on its way to the submenu. */
const SUBMENU_DELAY = 150

export type MenuContentProps = Omit<PopoverProps, 'role'>

/**
 * Opened menu without a trigger, e.g. for a context menu: pass the position of the pointer as `anchor`.
 * The highlighted item is the focused one, for both the keyboard and the pointer.
 */
export function MenuContent({ className, onClose, onKeyDown, children, ...props }: MenuContentProps) {
  const ref = useRef<HTMLDivElement>(null)
  const parentMenu = useContext(MenuContext)
  const closeMenu = parentMenu?.closeMenu ?? onClose
  const [openItem, setOpenItem] = useState<HTMLElement | null>(null)
  const hoveredItemRef = useRef<HTMLElement>()
  const submenuTimeoutRef = useRef<number>()
  const context = useMemo(() => ({ closeMenu, openItem, setOpenItem }), [closeMenu, openItem])

  const cancelHover = () => {
    window.clearTimeout(submenuTimeoutRef.current)
    hoveredItemRef.current = undefined
  }

  useEffect(() => () => window.clearTimeout(submenuTimeoutRef.current), [])

  useLayoutEffect(() => {
    // Opened with the keyboard
    if (ref.current?.matches(':focus-visible')) getItems(ref.current)[0]?.focus()
  }, [])

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)

    const { activeElement } = e.currentTarget.ownerDocument
    if (e.key === 'Tab') {
      closeMenu()
    } else if (e.key === 'ArrowLeft' && parentMenu) {
      onClose()
    } else if (e.key === 'ArrowRight' && isSubMenuItem(activeElement)) {
      setOpenItem(activeElement)
    } else {
      const items = getItems(e.currentTarget)
      const target = getNextItem(items, e.key)
      if (!target) return
      target.focus()
      setOpenItem(null)
    }
    e.preventDefault()
    e.stopPropagation()
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    // The pointer is already in the submenu, which is rendered inside of this menu
    if (!isInMenu(e.target as Element, e.currentTarget)) {
      cancelHover()
      return
    }

    const item = getItems(e.currentTarget).find((it) => it.contains(e.target as Node))
    const target = item ?? e.currentTarget
    target.focus({ preventScroll: true })

    if (item && item !== hoveredItemRef.current) {
      cancelHover()
      hoveredItemRef.current = item
      submenuTimeoutRef.current = window.setTimeout(() => setOpenItem(isSubMenuItem(item) ? item : null), SUBMENU_DELAY)
    }
  }

  return (
    <Popover
      ref={ref}
      className={cx(styles.menu, className)}
      role="menu"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={(e) => {
        cancelHover()
        e.currentTarget.focus({ preventScroll: true })
      }}
      // The menu may be inside of a clickable element, e.g. a list item
      onClick={(e) => e.stopPropagation()}
      {...props}
    >
      <MenuContext.Provider value={context}>{children}</MenuContext.Provider>
    </Popover>
  )
}

function getItems(menu: HTMLElement): HTMLElement[] {
  const items = [...menu.querySelectorAll<HTMLElement>('[role="menuitem"]:not(:disabled)')]
  return items.filter((item) => isInMenu(item, menu))
}

/** False for the elements of its submenus */
function isInMenu(element: Element, menu: HTMLElement): boolean {
  return element.closest('[role="menu"]') === menu
}

function isSubMenuItem(element: Element | null): element is HTMLElement {
  return element?.getAttribute('aria-haspopup') === 'menu'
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
