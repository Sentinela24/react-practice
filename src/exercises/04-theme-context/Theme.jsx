import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ initialTheme = 'light', children }) {
  // Your code here
  const [theme, setTheme] = useState(initialTheme)

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  // Your code here
  const themeContext = useContext(ThemeContext)
  if (!themeContext) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return themeContext
}

export function ThemeToggle() {
  // Your code here
  const { theme, toggleTheme } = useTheme()

  return (
    <button onClick={() => toggleTheme()}>
      Switch to {theme === 'light' ? 'dark' : 'light'} mode
    </button>
  )
}

export function ThemedPanel({ children }) {
  // Your code here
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
