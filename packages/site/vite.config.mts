import { copyFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import checker from 'vite-plugin-checker'

import { dynamicTSConfig, externalizeAllDependencies } from '../../vite.config.mjs'

function copyIcons() {
  return {
    name: 'copy-icons',
    closeBundle() {
      const iconDir = resolve(process.cwd(), 'dist/icons')
      mkdirSync(iconDir, { recursive: true })
      copyFileSync(resolve(process.cwd(), '../react/src/components/Logo/arkticum.svg'), resolve(iconDir, 'arkticum.svg'))
    },
  }
}

export default defineConfig({
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV),
  },
  plugins: [
    dts({
      rollupTypes: true,
      tsconfigPath: dynamicTSConfig(),
    }),
    checker({
      typescript: {
        tsconfigPath: dynamicTSConfig(),
      },
    }),
    copyIcons(),
  ],
  resolve: {
    alias: {
      '@': resolve(process.cwd(), './src'),
    },
  },
  css: {
    modules: {
      localsConvention: 'camelCase',
    },
  },
  build: {
    sourcemap: true,
    cssCodeSplit: false,
    lib: {
      entry: {
        index: resolve(process.cwd(), 'src/index.ts'),
      },
      name: 'Components',
      fileName: (_format, entryName) => `${entryName}.js`,
      formats: ['es'],
    },
    rollupOptions: {
      external: (id) => {
        if (id === 'react' || id === 'react-dom' || id.startsWith('react/') || id.startsWith('react-dom/')) {
          return true
        }
        return externalizeAllDependencies(id, resolve(process.cwd(), './package.json'))
      },
      output: {
        assetFileNames: 'styles.[ext]',
        sourcemapExcludeSources: false,
      },
    },
  },
})
