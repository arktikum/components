import type { SVGProps } from 'react'

export function ChevronsUpDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="12"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="none"
      />
      <path d="m8.5 14 3.5 3.5 3.5-3.5" />
      <path d="m8.5 10 3.5-3.5 3.5 3.5" />
    </svg>
  )
}
