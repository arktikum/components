import type { SVGProps } from 'react'

export function CalendarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="2"
        y="3"
        width="12"
        height="11"
        rx="2.5"
      />
      <path d="M2 6.75h12M5.25 1.5v3M10.75 1.5v3" />
    </svg>
  )
}
