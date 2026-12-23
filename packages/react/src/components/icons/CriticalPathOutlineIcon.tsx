import type { SVGProps } from 'react'

export function CriticalPathOutlineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {/* CriticalPathIcon curve, trimmed at the circle edges */}
      <path d="M4.95 4.42C7.8 5.8 8.2 10.2 11.05 11.58" />
      <path d="M5 4H11" />
      <circle
        cx="3.25"
        cy="4"
        r="1.75"
      />
      <circle
        cx="12.75"
        cy="4"
        r="1.75"
      />
      <circle
        cx="12.75"
        cy="12"
        r="1.75"
      />
    </svg>
  )
}
