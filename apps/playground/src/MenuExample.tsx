import {
  Button,
  ChevronIcon,
  EditIcon,
  IconButton,
  Menu,
  MenuItem,
  MenuSection,
  MoreIcon,
  PlusIcon,
  TrashIcon,
} from '@arktikum/components-react'

export function MenuExample() {
  return (
    <>
      <Menu
        aria-label="Task actions"
        renderTrigger={(props) => (
          <Button {...props}>
            Menu
            <ChevronIcon width={10} />
          </Button>
        )}
      >
        <MenuSection>
          <MenuItem
            icon={<EditIcon />}
            shortcut="⌘E"
            onClick={() => window.alert('Edit')}
          >
            Edit
          </MenuItem>
          <MenuItem
            icon={<PlusIcon />}
            shortcut="⌘N"
            disabled
          >
            Add subtask
          </MenuItem>
        </MenuSection>
        <MenuSection title="Move">
          <MenuItem shortcut="⌥⇧→">Indent</MenuItem>
          <MenuItem shortcut="⌥⇧←">Outdent</MenuItem>
        </MenuSection>
        <MenuSection>
          <MenuItem
            icon={<TrashIcon />}
            shortcut="⌫"
            onClick={() => window.alert('Delete')}
          >
            Delete
          </MenuItem>
        </MenuSection>
      </Menu>
      <Menu
        aria-label="Export"
        renderTrigger={(props) => (
          <IconButton
            title="Export"
            {...props}
          >
            <MoreIcon />
          </IconButton>
        )}
      >
        <MenuItem>Export to MS Project</MenuItem>
        <MenuItem>Export to CSV</MenuItem>
      </Menu>
    </>
  )
}
