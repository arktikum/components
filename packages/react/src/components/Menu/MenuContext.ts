import { createContext } from 'react'

interface MenuContextValue {
  /** Closes the menu that contains the item, with all its parents */
  closeMenu: () => void
  /** The item whose submenu is open */
  openItem: HTMLElement | null
  setOpenItem: (item: HTMLElement | null) => void
}

export const MenuContext = createContext<MenuContextValue | null>(null)
