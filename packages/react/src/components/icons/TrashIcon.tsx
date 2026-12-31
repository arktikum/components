import type { SVGProps } from 'react'

export function TrashIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M2.8 4.2h10.4M6.2 4.2V2.7h3.6v1.5M4.1 4.2l.6 9.1h6.6l.6-9.1M6.7 6.8v3.9M9.3 6.8v3.9" />
    </svg>
  )
}
