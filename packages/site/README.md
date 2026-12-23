# @arktikum/components-site

Reusable React UI components for building playgrounds.

## Usage

```tsx
import { Header, Layout, FloatingToolbar } from '@arktikum/components-site'
import '@arktikum/components-react/styles.css'
import '@arktikum/components-site/styles.css'
```

`Header` renders `Logo`, `LinkIcon` and `GitHubIcon` from `@arktikum/components-react`, so that package's styles are required too.

## Components

- `Layout` — full-height app shell
- `Body` — fills the remaining layout height
- `Favicon` — sets the page favicon (defaults to the Arktikum mark)
- `Header` — configurable header with `title`, `logo`, `githubLink` and `toolbar` props
- `Title` — header building block
- `FloatingToolbar` and its layout pieces (`FloatingToolbarSection`, `FloatingToolbarDivider`, `FloatingToolbarField`, `FloatingToolbarFieldValue`, `FloatingToolbarIconGroup`)

## Assets

The Arktikum mark is published as a package asset and can be imported by any consumer:

```ts
import iconUrl from '@arktikum/components-site/icons/arkticum.svg'
```
