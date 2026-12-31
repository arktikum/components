import {
  Button,
  ChevronIcon,
  EditIcon,
  IconButton,
  Menu,
  MenuItem,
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
        <MenuItem
          icon={<EditIcon />}
          onClick={() => window.alert('Edit')}
        >
          Edit
        </MenuItem>
        <MenuItem
          icon={<PlusIcon />}
          disabled
        >
          Add subtask
        </MenuItem>
        <MenuItem
          icon={<TrashIcon />}
          onClick={() => window.alert('Delete')}
        >
          Delete
        </MenuItem>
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
