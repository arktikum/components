import { resolve } from 'node:path'

import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src'),
    },
  },
  test: {
    // The clocks change here, unlike in UTC
    env: { TZ: 'Europe/Berlin' },
  },
})
