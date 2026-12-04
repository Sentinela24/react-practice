import { createContext, useContext, useState } from 'react'

export function ThemeProvider({ initialTheme = 'light', children }) {
  // Your code here
  return children
}

export function useTheme() {
  // Your code here
}

export function ThemeToggle() {
  // Your code here
  return <button>Switch to dark mode</button>
}

export function ThemedPanel({ children }) {
  // Your code here
  return <div className="panel panel-light">{children}</div>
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
