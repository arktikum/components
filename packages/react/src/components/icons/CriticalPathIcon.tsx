import type { SVGProps } from 'react'

export function CriticalPathIcon(props: SVGProps<SVGSVGElement>) {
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
      {/* Critical path: solid nodes */}
      <path d="M3 4C8.5 4 7.5 12 13 12" />
      <circle
        cx="3"
        cy="4"
        r="2"
        fill="currentColor"
        stroke="none"
      />
      <circle
        cx="13"
        cy="12"
        r="2"
        fill="currentColor"
        stroke="none"
      />
      {/* Branch with slack: hollow node */}
      <path d="M5 4H11" />
      <circle
        cx="12.75"
        cy="4"
        r="1.75"
      />
    </svg>
  )
}
