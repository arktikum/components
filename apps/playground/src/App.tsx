import {
  Button,
  CriticalPathIcon,
  CriticalPathOutlineIcon,
  IconButton,
  Select,
  Switcher,
  SwitcherItem,
} from '@arktikum/components-react'
import {
  Body,
  Favicon,
  FloatingToolbar,
  FloatingToolbarDivider,
  FloatingToolbarField,
  FloatingToolbarFieldValue,
  FloatingToolbarIconGroup,
  FloatingToolbarSection,
  Header,
  Layout,
} from '@arktikum/components-site'
import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from 'react'

import styles from './App.module.css'
import { ListExample } from './ListExample.tsx'

import '@arktikum/components-react/styles.css'
import '@arktikum/components-site/styles.css'

const SAMPLE_SIZES = [10, 100, 1_000, 10_000, 100_000, 1_000_000] as const
const TIME_UNITS = ['hour', 'day', 'week', 'month', 'quarter', 'year'] as const
const VIEWS = ['gantt', 'grid', 'timeline'] as const
const ZOOM_MIN = 5
const ZOOM_MAX = 200

export function App() {
  const [sampleSize, setSampleSize] = useState(100)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [zoom, setZoom] = useState(30)
  const [scale, setScale] = useState('day')
  const [view, setView] = useState('gantt')
  const [showCriticalPath, setShowCriticalPath] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const handleSampleSizeChange = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    setSampleSize(Number(event.target.value))
  }, [])

  const handleScaleChange = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    setScale(event.target.value)
  }, [])

  const handleZoomIn = useCallback(() => {
    setZoom((current) => Math.min(Math.round(current * 1.5), ZOOM_MAX))
  }, [])

  const handleZoomOut = useCallback(() => {
    setZoom((current) => Math.max(Math.round(current / 1.5), ZOOM_MIN))
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }, [])

  const toggleCriticalPath = useCallback(() => {
    setShowCriticalPath((current) => !current)
  }, [])

  const summary = useMemo(
    () =>
      `${sampleSize.toLocaleString()} rows · ${zoom}px per unit · ${scale} · ${view} · critical path ${showCriticalPath ? 'on' : 'off'}`,
    [sampleSize, zoom, scale, view, showCriticalPath]
  )

  return (
    <Layout>
      <Favicon />
      <Header
        title="Arktikum Playground"
        githubLink="https://github.com/arktikum/site"
        toolbar={
          <>
            <Switcher
              value={view}
              size="small"
              onValueChange={setView}
              aria-label="View mode"
            >
              {VIEWS.map((item) => (
                <SwitcherItem
                  key={item}
                  value={item}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </SwitcherItem>
              ))}
            </Switcher>
            <Button
              variant="icon"
              onClick={handleZoomOut}
              title="Zoom out"
            >
              −
            </Button>
            <Button
              variant="icon"
              onClick={handleZoomIn}
              title="Zoom in"
            >
              +
            </Button>
            <Button>Apply</Button>
            <Button variant="link">Go to</Button>
            <IconButton
              onClick={toggleCriticalPath}
              checked={showCriticalPath}
              title="Show critical path"
            >
              <CriticalPathIcon />
            </IconButton>
            <IconButton
              onClick={toggleCriticalPath}
              checked={showCriticalPath}
              title="Show critical path"
            >
              <CriticalPathOutlineIcon />
            </IconButton>
            <IconButton
              onClick={toggleTheme}
              title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            >
              {theme === 'light' ? '☾' : '☀'}
            </IconButton>
          </>
        }
      />

      <Body>
        <div className={styles.content}>
          <ListExample />
          <div
            className={styles.stage}
            role="img"
            aria-label="Gantt chart placeholder"
          >
            <p className={styles.stageTitle}>Gantt chart placeholder</p>
            <p className={styles.stageMeta}>{summary}</p>
          </div>
        </div>

        <FloatingToolbar>
          <FloatingToolbarSection>
            <FloatingToolbarField label="Sample:">
              <Select
                value={sampleSize}
                onChange={handleSampleSizeChange}
                title="Sample size"
              >
                {SAMPLE_SIZES.map((size) => (
                  <option
                    key={size}
                    value={size}
                  >
                    {size.toLocaleString()}
                  </option>
                ))}
              </Select>
            </FloatingToolbarField>

            <FloatingToolbarField label="Rows:">
              <FloatingToolbarFieldValue>{sampleSize.toLocaleString()}</FloatingToolbarFieldValue>
            </FloatingToolbarField>

            <FloatingToolbarField label="Theme:">
              <Button
                variant="icon"
                onClick={toggleTheme}
                title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              >
                {theme === 'light' ? '☾' : '☀'}
              </Button>
            </FloatingToolbarField>
          </FloatingToolbarSection>

          <FloatingToolbarDivider />

          <FloatingToolbarSection>
            <FloatingToolbarField label="Zoom:">
              <FloatingToolbarIconGroup>
                <Button
                  variant="icon"
                  onClick={handleZoomOut}
                  title="Zoom out"
                >
                  −
                </Button>
                <Button
                  variant="icon"
                  onClick={handleZoomIn}
                  title="Zoom in"
                >
                  +
                </Button>
              </FloatingToolbarIconGroup>
            </FloatingToolbarField>

            <FloatingToolbarField label="Scale:">
              <Select
                value={scale}
                onChange={handleScaleChange}
                title="Time scale"
              >
                {TIME_UNITS.map((unit) => (
                  <option
                    key={unit}
                    value={unit}
                  >
                    {unit.charAt(0).toUpperCase() + unit.slice(1)}
                  </option>
                ))}
              </Select>
            </FloatingToolbarField>
          </FloatingToolbarSection>
        </FloatingToolbar>
      </Body>
    </Layout>
  )
}
