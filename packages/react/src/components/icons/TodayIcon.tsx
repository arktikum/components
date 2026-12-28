import type { SVGProps } from 'react'

export function TodayIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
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
      <path d="M5.25 1.5v3M10.75 1.5v3" />
      <circle
        cx="8"
        cy="9.25"
        r="1.75"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}
