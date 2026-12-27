import type { SVGProps } from 'react'

import { useId } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './icons.module.css'

const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315]

export interface ThemeIconProps extends SVGProps<SVGSVGElement> {
  variant: 'moon' | 'sun'
}

/** Keep it mounted and change `variant` to morph between the sun and the moon. */
export function ThemeIcon({ variant, className, ...props }: ThemeIconProps) {
  const maskId = `ark-moon-${useId().replaceAll(':', '')}`

  return (
    <svg
      className={cx(variant === 'moon' && styles.moon, className)}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <mask id={maskId}>
        <rect
          width="16"
          height="16"
          fill="white"
        />
        <circle
          className={styles.moonShadow}
          cx="8"
          cy="8"
          r="5"
          fill="black"
        />
      </mask>
      <circle
        className={styles.sunDisc}
        cx="8"
        cy="8"
        r="6"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
      <g
        className={styles.sunRays}
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      >
        {RAY_ANGLES.map((angle) => (
          <path
            key={angle}
            d="M8 1.2V2.4"
            transform={`rotate(${angle} 8 8)`}
          />
        ))}
      </g>
    </svg>
  )
}
