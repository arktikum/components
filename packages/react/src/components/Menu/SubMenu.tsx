import type { ReactNode } from 'react'

import { useContext, useState } from 'react'

import { ChevronIcon } from '@/components/icons/index.ts'

import styles from './Menu.module.css'
import { MenuContent } from './MenuContent.tsx'
import { MenuContext } from './MenuContext.ts'
import { MenuItem } from './MenuItem.tsx'

export interface SubMenuProps {
  label: string
  icon?: ReactNode
  /** Rendered only while the submenu is open */
  children: ReactNode
}

/** Item of a menu that opens another menu beside it */
export function SubMenu({ label, icon, children }: SubMenuProps) {
  const menu = useContext(MenuContext)
  const [item, setItem] = useState<HTMLButtonElement | null>(null)
  const isOpen = item !== null && menu?.openItem === item

  return (
    <>
      <MenuItem
        ref={setItem}
        icon={icon}
        keepOpen
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => menu?.setOpenItem(item)}
      >
        {label}
        <ChevronIcon className={styles.subMenuIcon} />
      </MenuItem>
      {isOpen && (
        <MenuContent
          className={styles.subMenu}
          anchor={item}
          placement="beside"
          aria-label={label}
          onClose={() => menu?.setOpenItem(null)}
        >
          {children}
        </MenuContent>
      )}
    </>
  )
}
