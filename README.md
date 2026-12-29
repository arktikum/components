<div align="center">

<img src="./packages/react/src/components/Logo/arkticum.svg" alt="Arktikum" width="64" height="64">

# Arktikum Components

**Reusable React UI for Arktikum apps and libraries.**

[![@arktikum/components-react](https://img.shields.io/npm/v/%40arktikum%2Fcomponents-react?style=flat-square&label=%40arktikum%2Fcomponents-react&color=6366f1)](https://www.npmjs.com/package/@arktikum/components-react)
[![@arktikum/components-site](https://img.shields.io/npm/v/%40arktikum%2Fcomponents-site?style=flat-square&label=%40arktikum%2Fcomponents-site&color=6366f1)](https://www.npmjs.com/package/@arktikum/components-site)
[![License: MIT](https://img.shields.io/badge/license-MIT-6366f1?style=flat-square)](./LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/arktikum/components?style=flat-square&color=6366f1)](https://github.com/arktikum/components)

</div>

---

The shared UI behind [Gantt](https://github.com/arktikum/gantt), [Kanban](https://github.com/arktikum/kanban), [Calendar](https://github.com/arktikum/calendar) and [Arktikum for Obsidian](https://community.obsidian.md/plugins/arktikum). Small typed components with light and dark themes, customizable with CSS variables.

## Packages

| Package | Description |
| --- | --- |
| [`@arktikum/components-react`](./packages/react) | Buttons, selects, checkboxes, lists, icons and other UI components. |
| [`@arktikum/components-site`](./packages/site) | Layout, header and floating toolbar for playgrounds and demo sites. |

## Quick start

```bash
pnpm add @arktikum/components-react
```

```tsx
import { Button, Select } from '@arktikum/components-react'
import '@arktikum/components-react/styles.css'

export function App() {
  return (
    <>
      <Select aria-label="Scale" width="fitContent">
        <option>Day</option>
        <option>Week</option>
      </Select>
      <Button>Apply</Button>
    </>
  )
}
```

Set `data-theme="dark"` on the root element to enable the dark theme.

## Development

Requires Node 24.5.0 and pnpm 10.14.0.

```bash
pnpm install
pnpm build   # build all packages
pnpm dev     # run the playground
pnpm lint    # lint and fix all projects
```

## License

[MIT](./LICENSE)
