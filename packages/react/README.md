# @arktikum/components-react

Reusable React UI components for Arktikum.

## Usage

```tsx
import { Button, IconButton, List, ListItem, Logo, Select, Separator, Switcher, SwitcherItem } from '@arktikum/components-react'
import '@arktikum/components-react/styles.css'
```

## Components

- `Button` — link and icon button variants
- `IconButton` — compact borderless button for a single icon (pass `aria-label` or `title`)
- `Switcher`, `SwitcherItem` — shadcn-style tab list (no content) with a sliding active background
- `List` — generic list shell with a header, scroll container, resizable width and optional collapse button
- `ListItem` — presentational list row with selection, editing, drag-and-drop and expand/collapse support
- `Logo` — logo image in two sizes (defaults to the Arktikum mark, also exported as `arktikumLogo`)
- `Select` — styled native select
- `Separator` — inline vertical separator
- `ChevronIcon`, `CollapseIcon`, `ExpandIcon` — small inline SVG icons
