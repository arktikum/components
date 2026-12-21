import type { ImgHTMLAttributes } from 'react'

import defaultLogo from './arkticum.svg?inline'
import styles from './Logo.module.css'

export interface LogoProps extends ImgHTMLAttributes<HTMLImageElement> {
  size?: 'small' | 'medium'
}

export function Logo({ alt = '', className, src = defaultLogo, size, ...props }: LogoProps) {
  const classes = [styles.logo, className, styles[size ?? 'medium']].filter(Boolean).join(' ')

  return (
    <img
      className={classes}
      src={src}
      alt={alt}
      {...props}
    />
  )
}
