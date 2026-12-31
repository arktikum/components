import { Button, CloseIcon, Dialog, EditIcon, IconButton, Popover, TrashIcon } from '@arktikum/components-react'
import { useState } from 'react'

import styles from './PopupsExample.module.css'

export function PopupsExample() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [isConfirming, setIsConfirming] = useState(false)

  const closeDialog = () => setIsConfirming(false)
  const closePopover = () => {
    setAnchor(null)
    closeDialog()
  }

  return (
    <>
      <Button
        aria-expanded={anchor !== null}
        onClick={(e) => setAnchor(anchor ? null : e.currentTarget)}
      >
        Popover
      </Button>
      {anchor && (
        <Popover
          className={styles.popover}
          anchor={anchor}
          aria-label="Task"
          onClose={closePopover}
        >
          <div className={styles.header}>
            Implementation
            <IconButton title="Edit">
              <EditIcon />
            </IconButton>
            <IconButton
              title="Delete"
              onClick={() => setIsConfirming(true)}
            >
              <TrashIcon />
            </IconButton>
            <IconButton
              title="Close"
              onClick={closePopover}
            >
              <CloseIcon />
            </IconButton>
          </div>
          Jan 29 – Feb 23, 40% done
          {isConfirming && (
            <Dialog
              title="Delete the task?"
              onClose={closeDialog}
            >
              <Button onClick={closePopover}>Delete</Button>
              <Button onClick={closeDialog}>Cancel</Button>
            </Dialog>
          )}
        </Popover>
      )}
    </>
  )
}
