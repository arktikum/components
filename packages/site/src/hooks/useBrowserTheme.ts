import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const DARK_QUERY = '(prefers-color-scheme: dark)'

function subscribe(onChange: () => void) {
  const query = window.matchMedia(DARK_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const getSnapshot = (): Theme => (window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light')

const getServerSnapshot = (): Theme => 'light'

/** Theme preferred by the browser or OS; updates when the preference changes. */
export function useBrowserTheme(): Theme {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
