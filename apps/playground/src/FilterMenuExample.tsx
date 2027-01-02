import { FilterIcon, IconButton, Menu, MenuItem, MenuSection, SubMenu } from '@arktikum/components-react'
import { useState } from 'react'

const GROUPS = [
  { name: 'Status', values: ['To do', 'In progress', 'Done'] },
  { name: 'Department', values: ['Design', 'Engineering', 'Management', 'Operations', 'Quality'] },
] as const

export function FilterMenuExample() {
  const [selected, setSelected] = useState<readonly string[]>([])

  const renderItem = (value: string) => (
    <MenuItem
      key={value}
      keepOpen
      onClick={() =>
        setSelected(selected.includes(value) ? selected.filter((it) => it !== value) : [...selected, value])
      }
    >
      {selected.includes(value) ? '✓ ' : ''}
      {value}
    </MenuItem>
  )

  return (
    <Menu
      aria-label="Filter"
      renderTrigger={(props) => (
        <IconButton
          title="Filter"
          {...props}
        >
          <FilterIcon active={selected.length > 0} />
        </IconButton>
      )}
    >
      <MenuSection>{renderItem('Not finished')}</MenuSection>
      <MenuSection>
        {GROUPS.map(({ name, values }) => (
          <SubMenu
            key={name}
            label={name}
          >
            {values.map(renderItem)}
          </SubMenu>
        ))}
        <MenuItem
          disabled={selected.length === 0}
          onClick={() => setSelected([])}
        >
          Clear
        </MenuItem>
      </MenuSection>
    </Menu>
  )
}
