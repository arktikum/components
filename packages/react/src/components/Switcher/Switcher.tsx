import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent as ReactMouseEvent,
} from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './Switcher.module.css'

interface SwitcherContextValue {
  value: string
  onValueChange: (value: string) => void
}

const SwitcherContext = createContext<SwitcherContextValue | null>(null)

export interface SwitcherProps extends HTMLAttributes<HTMLDivElement> {
  value: string
  size?: 'small' | 'medium'
  onValueChange: (value: string) => void
}

export function Switcher({ value, onValueChange, className, children, ...props }: SwitcherProps) {
  const size = props.size ?? 'medium'
  const containerRef = useRef<HTMLDivElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const container = containerRef.current
    const indicator = indicatorRef.current
    if (!container || !indicator) return

    const findActive = () =>
      Array.from(container.querySelectorAll<HTMLElement>('[data-value]')).find(
        (item) => item.dataset.value === value
      )

    const measure = () => {
      const active = findActive()
      if (!active) return

      const containerRect = container.getBoundingClientRect()
      const activeRect = active.getBoundingClientRect()

      indicator.style.left = `${activeRect.left - containerRect.left}px`
      indicator.style.width = `${activeRect.width}px`
    }

    measure()

    const active = findActive()
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(container)
    if (active) {
      resizeObserver.observe(active)
    }

    return () => {
      resizeObserver.disconnect()
    }
  }, [value])

  return (
    <SwitcherContext.Provider value={{ value, onValueChange }}>
      <div
        ref={containerRef}
        role="group"
        className={cx(styles.switcher, styles[size], className)}
        {...props}
      >
        <span
          ref={indicatorRef}
          className={styles.indicator}
          aria-hidden="true"
        />
        {children}
      </div>
    </SwitcherContext.Provider>
  )
}

export interface SwitcherItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  value: string
}

export function SwitcherItem({ value, className, children, onClick, ...props }: SwitcherItemProps) {
  const context = useContext(SwitcherContext)
  const active = context?.value === value

  const handleClick = (event: ReactMouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (!event.defaultPrevented) {
      context?.onValueChange(value)
    }
  }

  return (
    <button
      {...props}
      type="button"
      className={cx(styles.item, active && styles.itemActive, className)}
      data-value={value}
      aria-pressed={active}
      onClick={handleClick}
    >
      {children}
    </button>
  )
}
