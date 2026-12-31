import type { SVGProps } from 'react'

export function MoreIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3.5 8h.01M8 8h.01M12.5 8h.01" />
    </svg>
  )
}
