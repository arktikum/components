import { useEffect } from 'react'

import defaultIcon from '../Logo/arkticum.svg?inline'

export interface FaviconProps {
  href?: string
  type?: string
}

export function Favicon({ href = defaultIcon, type = 'image/svg+xml' }: FaviconProps) {
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'icon'
      document.head.appendChild(link)
    }

    link.type = type
    link.href = href
  }, [href, type])

  return null
}
