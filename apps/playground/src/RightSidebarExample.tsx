import { EmptyPlaceholder, Sidebar } from '@arktikum/components-react'

import styles from './ListExample.module.css'

export function RightSidebarExample() {
  return (
    <Sidebar
      className={styles.sidebar}
      side="right"
      variant="island"
    >
      <EmptyPlaceholder title="Right sidebar">Drag its left edge to resize it</EmptyPlaceholder>
    </Sidebar>
  )
}
