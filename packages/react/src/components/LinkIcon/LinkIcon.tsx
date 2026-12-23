import type { AnchorHTMLAttributes } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './LinkIcon.module.css'

export interface LinkIconProps extends AnchorHTMLAttributes<HTMLAnchorElement> {}

export function LinkIcon({ className, rel = 'noopener noreferrer', target = '_blank', ...props }: LinkIconProps) {
  return (
    <a
      className={cx(styles.linkIcon, className)}
      rel={rel}
      target={target}
      {...props}
    />
  )
}
