import {
  Button,
  CalendarIcon,
  ChevronsUpDownIcon,
  ColumnsIcon,
  CriticalPathIcon,
  CriticalPathOutlineIcon,
  GroupButton,
  IconButton,
  Select,
  SidebarIcon,
  Switcher,
  SwitcherItem,
  ThemeIcon,
  TodayFocusIcon,
  TodayIcon,
} from '@arktikum/components-react'
import {
  Body,
  Favicon,
  FloatingToolbar,
  FloatingToolbarDivider,
  FloatingToolbarField,
  FloatingToolbarFieldValue,
  FloatingToolbarSection,
  Header,
  Layout,
  useBrowserTheme,
  type Theme,
} from '@arktikum/components-site'
import { useCallback, useLayoutEffect, useMemo, useState, type ChangeEvent } from 'react'

import styles from './App.module.css'
import { CheckboxExample } from './CheckboxExample.tsx'
import { FormExample } from './FormExample.tsx'
import { GridExample } from './GridExample.tsx'
import { ListColumnsExample } from './ListColumnsExample.tsx'
import { ListExample } from './ListExample.tsx'
import { MenuExample } from './MenuExample.tsx'
import { PopupsExample } from './PopupsExample.tsx'
import { ToastExample } from './ToastExample.tsx'

import '@arktikum/components-react/styles.css'
import '@arktikum/components-site/styles.css'

const SAMPLE_SIZES = [10, 100, 1_000, 10_000, 100_000, 1_000_000] as const
const TIME_UNITS = ['hour', 'day', 'week', 'month', 'quarter', 'year'] as const
const HEADER_UNITS = [
  { value: 'day', label: 'Day' },
  { value: 'hour', label: 'Hours' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
] as const
const VIEWS = ['gantt', 'grid', 'timeline', 'calendar'] as const
const ZOOM_MIN = 5
const ZOOM_MAX = 200

export function App() {
  const [sampleSize, setSampleSize] = useState(100)
  const browserTheme = useBrowserTheme()
  const [selectedTheme, setSelectedTheme] = useState<Theme>()
  const theme = selectedTheme ?? browserTheme
  const [zoom, setZoom] = useState(30)
  const [scale, setScale] = useState('day')
  const [headerUnit, setHeaderUnit] = useState('day')
  const [view, setView] = useState('gantt')
  const [showCriticalPath, setShowCriticalPath] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const handleSampleSizeChange = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    setSampleSize(Number(event.target.value))
  }, [])

  const handleScaleChange = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    setScale(event.target.value)
  }, [])

  const handleHeaderUnitChange = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    setHeaderUnit(event.target.value)
  }, [])

  const handleZoomIn = useCallback(() => {
    setZoom((current) => Math.min(Math.round(current * 1.5), ZOOM_MAX))
  }, [])

  const handleZoomOut = useCallback(() => {
    setZoom((current) => Math.max(Math.round(current / 1.5), ZOOM_MIN))
  }, [])

  const toggleTheme = useCallback(() => {
    setSelectedTheme(theme === 'light' ? 'dark' : 'light')
  }, [theme])

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((current) => !current)
  }, [])

  const toggleCriticalPath = useCallback(() => {
    setShowCriticalPath((current) => !current)
  }, [])

  const headerUnitShortLabel = HEADER_UNITS.find(({ value }) => value === headerUnit)?.label.charAt(0)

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
            <IconButton
              onClick={toggleSidebar}
              title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            >
              <SidebarIcon open={sidebarOpen} />
            </IconButton>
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
            <GroupButton aria-label="Zoom">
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
            </GroupButton>
            <Button>Apply</Button>
            <Button variant="primary">Primary</Button>
            <PopupsExample />
            <MenuExample />
            <FormExample />
            <ToastExample />
            <Select
              value={headerUnit}
              width="fitContent"
              onChange={handleHeaderUnitChange}
              aria-label="Unit"
              title="Unit"
            >
              {HEADER_UNITS.map(({ value, label }) => (
                <option
                  key={value}
                  value={value}
                >
                  {label}
                </option>
              ))}
            </Select>
            <Select
              value={headerUnit}
              width="fitContent"
              divider
              selectedLabel={headerUnitShortLabel}
              onChange={handleHeaderUnitChange}
              aria-label="Unit (short label)"
              title="Unit (short label)"
            >
              {HEADER_UNITS.map(({ value, label }) => (
                <option
                  key={value}
                  value={value}
                >
                  {label}
                </option>
              ))}
            </Select>
            <Select
              value={headerUnit}
              variant="open"
              width="fitContent"
              onChange={handleHeaderUnitChange}
              aria-label="Unit (open)"
              title="Unit (open)"
            >
              {HEADER_UNITS.map(({ value, label }) => (
                <option
                  key={value}
                  value={value}
                >
                  {label}
                </option>
              ))}
            </Select>
            <Select
              value={headerUnit}
              variant="open"
              width="fitContent"
              icon={<ChevronsUpDownIcon />}
              onChange={handleHeaderUnitChange}
              aria-label="Unit (open, custom icon)"
              title="Unit (open, custom icon)"
            >
              {HEADER_UNITS.map(({ value, label }) => (
                <option
                  key={value}
                  value={value}
                >
                  {label}
                </option>
              ))}
            </Select>
            <Button variant="link">Go to</Button>
            <IconButton title="Go to today">
              <TodayIcon />
            </IconButton>
            <IconButton title="Go to today">
              <TodayFocusIcon />
            </IconButton>
            <IconButton title="Date format">
              <CalendarIcon />
            </IconButton>
            <IconButton title="Columns">
              <ColumnsIcon />
            </IconButton>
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
              <ThemeIcon variant={theme === 'light' ? 'moon' : 'sun'} />
            </IconButton>
          </>
        }
      />

      <Body>
        <div className={styles.content}>
          {sidebarOpen && view === 'calendar' && <CheckboxExample onCollapse={toggleSidebar} />}
          {sidebarOpen && view === 'timeline' && <ListColumnsExample />}
          {sidebarOpen && view !== 'calendar' && view !== 'timeline' && (
            <ListExample
              key={view === 'grid' ? 'empty' : 'tasks'}
              initialTasks={view === 'grid' ? [] : undefined}
              onCollapse={toggleSidebar}
            />
          )}
          {view === 'grid' ? (
            <GridExample />
          ) : (
            <div
              className={styles.stage}
              role="img"
              aria-label="Gantt chart placeholder"
            >
              <p className={styles.stageTitle}>Gantt chart placeholder</p>
              <p className={styles.stageMeta}>{summary}</p>
            </div>
          )}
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
                <ThemeIcon variant={theme === 'light' ? 'moon' : 'sun'} />
              </Button>
            </FloatingToolbarField>
          </FloatingToolbarSection>

          <FloatingToolbarDivider />

          <FloatingToolbarSection>
            <FloatingToolbarField label="Zoom:">
              <GroupButton aria-label="Zoom">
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
              </GroupButton>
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
