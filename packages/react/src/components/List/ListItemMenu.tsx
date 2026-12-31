import type { ReactNode } from 'react'

import { IconButton } from '@/components/IconButton/index.ts'
import { MoreIcon } from '@/components/icons/index.ts'
import { Menu } from '@/components/Menu/index.ts'

import styles from './ListItem.module.css'

interface ListItemMenuProps {
  label?: string
  children: ReactNode
}

export function ListItemMenu({ label, children }: ListItemMenuProps) {
  return (
    <Menu
      aria-label={label}
      renderTrigger={({ onClick, ...props }) => (
        <IconButton
          className={styles.menuButton}
          title="Actions"
          onClick={(e) => {
            // The row would be clicked too
            e.stopPropagation()
            onClick(e)
          }}
          {...props}
        >
          <MoreIcon />
        </IconButton>
      )}
    >
      {children}
    </Menu>
  )
}
