# @arktikum/site-components

Reusable React UI components for building playgrounds.

## Usage

```tsx
import { Button, Header, Layout, Select, FloatingToolbar } from '@arktikum/site-components'
import '@arktikum/site-components/styles.css'
```

## Components

- `Button`
- `Select`
- `Switcher` — shadcn-style tab list (no content) with a sliding active background
- `Layout` — full-height app shell
- `Body` — fills the remaining layout height
- `Favicon` — sets the page favicon (defaults to the Arktikum mark)
- `Header` — configurable header with `title`, `logo`, `githubLink` and `toolbar` props
- `Logo`, `Title` — header building blocks
- `FloatingToolbar` and its layout pieces (`FloatingToolbarSection`, `FloatingToolbarDivider`, `FloatingToolbarField`, `FloatingToolbarFieldValue`, `FloatingToolbarIconGroup`)

## Assets

The Arktikum mark is published as a package asset and can be imported by any consumer:

```ts
import iconUrl from '@arktikum/site-components/icons/arkticum.svg'
```
