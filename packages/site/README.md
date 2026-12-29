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

## Theming

The styles define light colors and a dark theme, which is enabled by `data-theme="dark"` on the root element. Override any `--pg-*` variable (`--pg-bg`, `--pg-surface`, `--pg-muted`, `--pg-border`, `--pg-header-border`, `--pg-text`, `--pg-text-secondary`, `--pg-accent`, `--pg-font-size`) on `:root` to customize them.

`useBrowserTheme` returns the theme preferred by the browser, `'light'` or `'dark'`, and updates when the preference changes:

```tsx
const theme = useBrowserTheme()

useLayoutEffect(() => {
  document.documentElement.setAttribute('data-theme', theme)
}, [theme])
```

## Assets

The Arktikum mark is published as a package asset and can be imported by any consumer:

```ts
import iconUrl from '@arktikum/components-site/icons/arkticum.svg'
```
