import { createContext, useCallback, useContext, useMemo, useState } from 'react'

// Default is null so useTheme can tell when there's no provider above it.
const ThemeContext = createContext(null)

export function ThemeProvider({ initialTheme = 'light', children }) {
  const [theme, setTheme] = useState(initialTheme)

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  // Memoised so consumers only re-render when the theme actually changes.
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === null) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button onClick={toggleTheme}>
      {theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
    </button>
  )
}

export function ThemedPanel({ children }) {
  const { theme } = useTheme()
  return <div className={`panel panel-${theme}`}>{children}</div>
}

// Already complete: don't change anything below this line.
function Toolbar() {
  return (
    <nav>
      <ToolbarActions />
    </nav>
  )
}

function ToolbarActions() {
  return (
    <div>
      <ThemeToggle />
    </div>
  )
}

export default function App({ initialTheme }) {
  return (
    <ThemeProvider initialTheme={initialTheme}>
      <header>
        <Toolbar />
      </header>
      <main>
        <ThemedPanel>
          <p>Hello from the panel</p>
        </ThemedPanel>
      </main>
    </ThemeProvider>
  )
}
