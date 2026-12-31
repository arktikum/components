# @arktikum/components-react

Reusable React UI components for Arktikum.

## Usage

```tsx
import { Button, Checkbox, ChevronsUpDownIcon, ColorIndicator, DotIndicator, EmptyPlaceholder, GroupButton, IconButton, LinkIcon, List, ListHeader, ListHeaderColumn, ListItem, ListItemBase, ListItemColumn, Logo, Select, Separator, Sidebar, Switcher, SwitcherItem } from '@arktikum/components-react'
import '@arktikum/components-react/styles.css'
```

## Components

- `Button` — link and icon button variants
- `Checkbox` — native checkbox in the given `color`, `--ark-checkbox-color` of the theme by default; `children` are its label (without them pass `aria-label`); `indicatorColor` shows a `DotIndicator` at the right side
- `ColorIndicator` — small two-tone circle in the given `color`; without `color` it is a neutral outlined circle, e.g. for finished items
- `DotIndicator` — small dot with a halo in the given `color`, e.g. to mark a category (pass `title`)
- `EmptyPlaceholder` — message centered in its container, with an optional `title`
- `GroupButton` — joins several `Button`s under one border with dividers between them (pass `aria-label`)
- `IconButton` — compact borderless button for a single icon (pass `aria-label` or `title`); set `checked` to use it as a toggle
- `LinkIcon` — link wrapping a single icon, opens in a new tab by default (pass `aria-label` or `title`)
- `Switcher`, `SwitcherItem` — shadcn-style tab list (no content) with a sliding active background
- `List` — generic scrollable list that fills its flex parent, e.g. a `Sidebar`; `header` takes a `ListHeader`; `emptyPlaceholder` is shown when there are no items
- `ListHeader` — header of a `List` with an optional `title` and `actions`; `children` are the column names on the second line; the height is always the same
- `ListHeaderColumn` — column title of a `ListHeader`; give it the same `width` as the `ListItemColumn`s below it
- `ListItem` — presentational list row with selection, editing, drag-and-drop and expand/collapse support; pass `onNavigate` to render the name as a link; `children` are rendered between the name and the icon
- `ListItemBase` — the same row without the name, icon and editing; `children` are its content, `trailing` is rendered at the right side regardless of `level`
- `ListItemColumn` — column of a `ListItem`; `width` is a number in px, `'20%'` of the row or `'1fr'` of the free space, which is shared with the name (`1fr`)
- `Logo` — logo image in two sizes (defaults to the Arktikum mark, also exported as `arktikumLogo`)
- `Select` — styled native select; `variant="open"` removes the border and the background until hovered; `width`: `'default'`, `'fullWidth'`, `'fitContent'` or a number in px; `divider` separates the value from the chevron; `selectedLabel` replaces the displayed value (e.g. a short form); `icon` replaces the default chevron, e.g. `icon={<ChevronsUpDownIcon />}`
- `Separator` — inline vertical separator; `spaceLeft` and `spaceRight` take `SMALL`, `MEDIUM`, `LARGE` or a number of pixels
- `Sidebar` — panel for a `List` or other content, resizable by its right edge between `minWidth` and `maxWidth`; `variant="island"` adds a border and round corners
- `ChevronIcon`, `ChevronsUpDownIcon`, `CollapseIcon`, `CriticalPathIcon`, `CriticalPathOutlineIcon`, `ExpandIcon`, `GitHubIcon`, `TodayFocusIcon`, `TodayIcon` — small inline SVG icons
- `SidebarIcon` (`open`), `ThemeIcon` (`variant`: `sun` or `moon`) — icons that animate between their states; keep them mounted and change the prop
