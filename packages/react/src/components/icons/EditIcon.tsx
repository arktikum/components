import type { SVGProps } from 'react'

export function EditIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M10.7 2.8l2.5 2.5-7.7 7.7-3.2.7.7-3.2z" />
    </svg>
  )
}
