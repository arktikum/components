import type { SVGProps } from 'react'

export interface FilterIconProps extends SVGProps<SVGSVGElement> {
  /** Shows a dot, for a filter that is on */
  active?: boolean
}

export function FilterIcon({ active = false, ...props }: FilterIconProps) {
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
      <path d={active ? 'M8.5 3H2l4.25 5.25V12l3.5 2V8.25l1-1.25' : 'M2 3h12L9.75 8.25V14l-3.5-2V8.25z'} />
      {active && (
        <circle
          cx="12.5"
          cy="3.5"
          r="2.5"
          fill="currentColor"
          stroke="none"
        />
      )}
    </svg>
  )
}
