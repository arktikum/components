import type { MouseEvent, ReactNode } from 'react'

import { useState } from 'react'

import type { MenuContentProps } from './MenuContent.tsx'

import { MenuContent } from './MenuContent.tsx'

export interface MenuTriggerProps {
  'aria-expanded': boolean
  'aria-haspopup': 'menu'
  onClick: (e: MouseEvent<HTMLElement>) => void
}

export interface MenuProps extends Omit<MenuContentProps, 'anchor' | 'onClose'> {
  /** Renders the element that opens the menu. It has to be focusable and to get the given props. */
  renderTrigger: (props: MenuTriggerProps) => ReactNode
}

export function Menu({ renderTrigger, ...props }: MenuProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)

  return (
    <>
      {renderTrigger({
        'aria-expanded': anchor !== null,
        'aria-haspopup': 'menu',
        onClick: (e) => setAnchor(anchor ? null : e.currentTarget),
      })}
      {anchor && (
        <MenuContent
          anchor={anchor}
          onClose={() => setAnchor(null)}
          {...props}
        />
      )}
    </>
  )
}
