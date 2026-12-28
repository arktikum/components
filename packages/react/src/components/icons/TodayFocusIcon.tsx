import type { SVGProps } from 'react'

export function TodayFocusIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M2 5.5V4.25A2.25 2.25 0 0 1 4.25 2H5.5" />
      <path d="M10.5 2h1.25A2.25 2.25 0 0 1 14 4.25V5.5" />
      <path d="M14 10.5v1.25A2.25 2.25 0 0 1 11.75 14H10.5" />
      <path d="M5.5 14H4.25A2.25 2.25 0 0 1 2 11.75V10.5" />
      <circle
        cx="8"
        cy="8"
        r="2"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}
