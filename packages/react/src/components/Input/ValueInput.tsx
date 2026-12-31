import type { InputHTMLAttributes } from 'react'

import { useEffect, useState } from 'react'

import { cx } from '@/utils/classNames.ts'

import { Input } from './Input.tsx'
import styles from './ValueInput.module.css'

export interface ValueInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onBlur' | 'onChange'> {
  type: 'date' | 'number' | 'time'
  value: string
  /** Called only with complete and valid values */
  onChange: (value: string) => void
}

/** Doesn't get in the way while the user is typing: incomplete values are neither reported nor corrected */
export function ValueInput({ type, value, className, onChange, ...props }: ValueInputProps) {
  const [text, setText] = useState(value)

  useEffect(() => setText(value), [value])

  return (
    <Input
      type={type}
      className={cx(styles[type], className)}
      value={text}
      onChange={({ target }) => {
        setText(target.value)
        if (target.validity.valid && isComplete(type, target.value)) onChange(target.value)
      }}
      onBlur={() => setText(value)}
      {...props}
    />
  )
}

function isComplete(type: ValueInputProps['type'], value: string): boolean {
  // While the user is typing 2026, the year is 0002, 0020 and 0202
  return type === 'date' ? /^[1-9]\d{3}-/.test(value) : value !== ''
}
