import type { ImgHTMLAttributes } from 'react'

import styles from './Logo.module.css'

export interface LogoProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string
}

export function Logo({ alt = '', className, src, ...props }: LogoProps) {
  const classes = [styles.logo, className].filter(Boolean).join(' ')

  return (
    <img
      className={classes}
      src={src}
      alt={alt}
      {...props}
    />
  )
}
