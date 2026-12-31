import type { ListColumnProps } from './ListColumn.tsx'

import { ListColumn } from './ListColumn.tsx'

export type ListHeaderColumnProps = ListColumnProps

/** With an equal `width` it is aligned with the `ListItemColumn`s of the rows. */
export function ListHeaderColumn(props: ListHeaderColumnProps) {
  return <ListColumn {...props} />
}
