import type { SVGProps } from 'react'

export function AlertIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle
        cx="8"
        cy="8"
        r="6"
      />
      <path d="M8 5v3.5M8 11h.01" />
    </svg>
  )
}
