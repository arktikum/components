import type { SVGProps } from 'react'

import { SidebarIcon } from './SidebarIcon.tsx'

export function CollapseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SidebarIcon
      open
      {...props}
    />
  )
}
