# @arktikum/components-react

Reusable React UI components for Arktikum.

## Usage

```tsx
import { Button, Checkbox, ChevronsUpDownIcon, ColorIndicator, DateInput, DateRangeRows, Dialog, DotIndicator, EmptyPlaceholder, FilterIcon, FormLayout, FormRow, GroupButton, IconButton, Input, LinkIcon, List, ListHeader, ListHeaderColumn, ListItem, ListItemBase, ListItemColumn, Logo, Menu, MenuContent, MenuItem, MenuSection, Popover, Select, Separator, Sidebar, SubMenu, Switcher, SwitcherItem, Textarea, ValueInput } from '@arktikum/components-react'
import '@arktikum/components-react/styles.css'
```

## Components

- `Button` — button with the variants `'primary'`, `'link'` and `'icon'`; the colors of the primary one are `--ark-button-primary-bg` and `--ark-button-primary-color`
- `Checkbox` — native checkbox in the given `color`, `--ark-checkbox-color` of the theme by default; `children` are its label (without them pass `aria-label`); `indicatorColor` shows a `DotIndicator` at the right side
- `ColorIndicator` — small two-tone circle in the given `color`; without `color` it is a neutral outlined circle, e.g. for finished items
- `DateInput` — edits a `Date` in the local time; `withTime` adds a time input; `label` is the name for screen readers
- `DateRangeRows` — `FormRow`s for the start, the end and "All day" of a `DateRange`; the end is exclusive: January 5 without a time ends on January 6 at 00:00
- `Dialog` — modal dialog with a `title`, open while it is rendered; `onClose` is called on Escape and on a click outside
- `DotIndicator` — small dot with a halo in the given `color`, e.g. to mark a category (pass `title`)
- `EmptyPlaceholder` — message centered in its container, with an optional `title`
- `FormLayout` — two columns, for the labels and the values of `FormRow`s
- `FormRow` — `label` and value (`children`) in a `FormLayout`; `htmlFor` takes the id of the control
- `GroupButton` — joins several `Button`s under one border with dividers between them (pass `aria-label`)
- `IconButton` — compact borderless button for a single icon (pass `aria-label` or `title`); set `checked` to use it as a toggle
- `Input`, `Textarea` — styled native controls that fill their row
- `ValueInput` — input of the `type` `'date'`, `'time'` or `'number'`; `onChange` gets only complete and valid values, so typing isn't interrupted (pass `aria-label`)
- `LinkIcon` — link wrapping a single icon, opens in a new tab by default (pass `aria-label` or `title`)
- `Switcher`, `SwitcherItem` — shadcn-style tab list (no content) with a sliding active background
- `List` — generic scrollable list that fills its flex parent, e.g. a `Sidebar`; `header` takes a `ListHeader`; `emptyPlaceholder` is shown when there are no items
- `ListHeader` — header of a `List` with an optional `title` and `actions`; `children` are the column names on the second line; the height is always the same
- `ListHeaderColumn` — column title of a `ListHeader`; give it the same `width` as the `ListItemColumn`s below it
- `ListItem` — presentational list row with selection, editing, drag-and-drop and expand/collapse support; `dropPosition` shows where a dragged row lands: `'before'`, `'after'` or `'inside'` it; pass `onNavigate` to render the name as a link; `children` are rendered between the name and the icon; `menuItems` takes `MenuItem`s, and the button of their menu replaces the icon while the row is hovered
- `ListItemBase` — the same row without the name, icon and editing; `children` are its content, `trailing` is rendered at the right side regardless of `level`
- `ListItemColumn` — column of a `ListItem`; `width` is a number in px, `'20%'` of the row or `'1fr'` of the free space, which is shared with the name (`1fr`)
- `Logo` — logo image in two sizes (defaults to the Arktikum mark, also exported as `arktikumLogo`)
- `Menu` — menu with a configurable trigger: `renderTrigger={(props) => <Button {...props}>Actions</Button>}`; closes after a click on an item, supports the arrow keys, Home and End
- `MenuItem` — action of a menu with an optional `icon` and `shortcut`; use `onClick` and `disabled` as in a button. `shortcut` is only shown at the right, e.g. `⌘E`, and the app handles the keys itself. With `keepOpen`, the menu stays open after a click, e.g. to choose several items
- `MenuSection` — group of `MenuItem`s with an optional `title`, separated from the items above it with a line
- `SubMenu` — item of a menu that opens another menu beside it, on hover, click, Enter or the right arrow: `<SubMenu label="Status">` with `MenuItem`s inside
- `MenuContent` — opened menu without a trigger, e.g. for a context menu: `anchor={new DOMRect(e.clientX, e.clientY)}`
- `Popover` — panel at an `anchor` (an element or a `DOMRect`), open while it is rendered, `placement` is `'below'` or `'beside'`; `onClose` is called on Escape and on a press outside; pass `aria-label`, and `role="menu"` for menus
- `Select` — styled native select; `variant="open"` removes the border and the background until hovered; `width`: `'default'`, `'fullWidth'`, `'fitContent'` or a number in px; `divider` separates the value from the chevron; `selectedLabel` replaces the displayed value (e.g. a short form); `icon` replaces the default chevron, e.g. `icon={<ChevronsUpDownIcon />}`
- `Separator` — inline vertical separator; `spaceLeft` and `spaceRight` take `SMALL`, `MEDIUM`, `LARGE` or a number of pixels
- `Sidebar` — panel for a `List` or other content, resizable by its inner edge between `minWidth` and `maxWidth`; `side` is `'left'` (default) or `'right'`; `variant="island"` adds a border and round corners
- `ToastProvider`, `useToast` — short messages at the bottom of the window, dark in both themes. Wrap the app in the provider, and call the function that the hook returns: `showToast('Saved')` or `showToast('No access', { variant: 'error', timeout: 10_000 })`. At most two toasts are shown at once, the next ones wait for their turn. A text that is already shown or waiting is skipped. `timeout` is in milliseconds; the provider takes the default one, which is 5000
- `CalendarIcon`, `ChevronIcon`, `ChevronsUpDownIcon`, `CloseIcon`, `CollapseIcon`, `ColumnsIcon`, `CriticalPathIcon`, `CriticalPathOutlineIcon`, `EditIcon`, `ExpandIcon`, `GitHubIcon`, `MoreIcon`, `PlusIcon`, `TodayFocusIcon`, `TodayIcon`, `TrashIcon` — small inline SVG icons
- `FilterIcon` — with `active`, it has a dot, for a filter that is on
- `SidebarIcon` (`open`), `ThemeIcon` (`variant`: `sun` or `moon`) — icons that animate between their states; keep them mounted and change the prop
