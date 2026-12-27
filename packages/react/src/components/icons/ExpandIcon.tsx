import type { SVGProps } from 'react'

import { SidebarIcon } from './SidebarIcon.tsx'

export function ExpandIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SidebarIcon
      open={false}
      {...props}
    />
  )
}
