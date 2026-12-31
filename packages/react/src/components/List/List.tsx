import type { ReactNode, UIEvent } from 'react'

import { Fragment, useCallback, useLayoutEffect, useRef } from 'react'

import { cx } from '@/utils/classNames.ts'

import styles from './List.module.css'

export type ListItemId = string | number

export type ListDropPosition = 'before' | 'after' | 'inside'

export interface DropIndicator {
  /** Id of the item the indicator is anchored to (matches `getItemId`). */
  itemId: ListItemId
  /** Render the indicator before or after the anchored item, or around it. */
  position: ListDropPosition
}

export interface ListRenderMeta {
  /** Drop position for this item, or `null` when it is not a drop target. */
  dropPosition: ListDropPosition | null
}

export interface ListProps<T> {
  className?: string
  /** Items to render. */
  items: ReadonlyArray<T>
  /** Stable id for each item, used as the React key. */
  getItemId: (item: T, index: number) => ListItemId
  /**
   * Renders the row content for a single item.
   *
   * The row itself is responsible for drawing its own drop indicator, using
   * `meta.dropPosition`. In virtualized mode the returned content must also
   * position itself absolutely (for example using the item's `y` offset); in
   * simple mode it is rendered in normal document flow.
   */
  renderItem: (item: T, index: number, meta: ListRenderMeta) => ReactNode
  /** Rendered in place of the rows when `items` is empty (for example an `EmptyPlaceholder`). */
  emptyPlaceholder?: ReactNode
  /** Rendered above the rows, usually a `ListHeader`. */
  header?: ReactNode

  /**
   * Virtualization is enabled when `totalHeight`, `scrollTop` and
   * `onScrollTopChange` are all provided. When omitted, the list renders its
   * items as a plain scrollable list with no external scroll sync.
   */
  totalHeight?: number
  scrollTop?: number
  onScrollTopChange?: (scrollTop: number) => void
  /** Row-anchored drop indicator, applied in both rendering modes. */
  dropIndicator?: DropIndicator | null
}

/**
 * Generic list that fills its flex parent, for example a `Sidebar`.
 *
 * It owns the header slot, the scroll container and drop-target propagation. It
 * knows nothing about tasks, stores or other domain state — items are rendered
 * via `renderItem`.
 *
 * Two rendering modes:
 * - Virtualized (default when `totalHeight`/`scrollTop`/`onScrollTopChange`
 *   are provided): a spacer sets the scrollable height and the scroll position
 *   is synced with the external `scrollTop`.
 * - Simple (those props omitted): items are rendered in normal flow and the
 *   container scrolls naturally.
 *
 * Drop indication is row-driven: when `dropIndicator` matches an item, that
 * item receives the drop position via `renderItem`'s `meta.dropPosition` and is
 * expected to render its own marker.
 */
export function List<T>({
  className,
  items,
  getItemId,
  renderItem,
  emptyPlaceholder,
  header,
  totalHeight,
  scrollTop,
  onScrollTopChange,
  dropIndicator = null,
}: ListProps<T>) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const isSyncingRef = useRef(false)
  const rafRef = useRef(0)

  const virtualized = totalHeight !== undefined && scrollTop !== undefined && onScrollTopChange !== undefined

  // Sync scroll position with the external scroll offset (useLayoutEffect to
  // avoid visible jitter). Exact comparison avoids the ~1px quantization jumps
  // during momentum deceleration.
  useLayoutEffect(() => {
    if (!virtualized || scrollTop === undefined) return

    const el = scrollRef.current
    if (el && el.scrollTop !== scrollTop) {
      isSyncingRef.current = true
      el.scrollTop = scrollTop
    }
  }, [virtualized, scrollTop])

  const handleScroll = useCallback(
    (e: UIEvent<HTMLDivElement>) => {
      if (!virtualized || !onScrollTopChange) return

      // Skip scroll events caused by programmatic sync.
      if (isSyncingRef.current) {
        isSyncingRef.current = false
        return
      }

      const target = e.currentTarget
      cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        onScrollTopChange(target.scrollTop)
      })
    },
    [virtualized, onScrollTopChange]
  )

  const renderRows = () =>
    items.map((item, index) => {
      const id = getItemId(item, index)
      const dropPosition = dropIndicator?.itemId === id ? dropIndicator.position : null

      return <Fragment key={id}>{renderItem(item, index, { dropPosition })}</Fragment>
    })

  const showEmptyPlaceholder = items.length === 0 && emptyPlaceholder !== undefined

  return (
    <div className={cx(styles.list, className)}>
      {header}
      <div
        ref={scrollRef}
        className={styles.rows}
        onScroll={handleScroll}
      >
        {showEmptyPlaceholder ? (
          emptyPlaceholder
        ) : virtualized ? (
          <>
            <div
              className={styles.rowsContent}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                minWidth: '1px',
                height: totalHeight,
              }}
            />
            <div
              style={{
                position: 'sticky',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 1,
              }}
            >
              {renderRows()}
            </div>
          </>
        ) : (
          renderRows()
        )}
      </div>
    </div>
  )
}
