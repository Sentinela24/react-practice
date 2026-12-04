# 04 · Theme context

**Topics:** `createContext`, `useContext`, custom hooks, avoiding prop drilling · **Time:** 20 min

Complete the exports in `Theme.jsx`. No props may be passed between `App`'s children to share the theme; use context.

## Requirements

1. `ThemeProvider({ initialTheme = 'light', children })` holds the current theme (`'light'` or `'dark'`) and provides it to its children.
2. `useTheme()` returns `{ theme, toggleTheme }`. `toggleTheme` switches between light and dark.
   If `useTheme` is called outside a `ThemeProvider`, it must throw
   `new Error('useTheme must be used within a ThemeProvider')`.
3. `ThemeToggle` renders a button:
   - text `Switch to dark mode` when the theme is light
   - text `Switch to light mode` when the theme is dark
   - clicking it toggles the theme
4. `ThemedPanel({ children })` renders a `<div>` with `className` `panel panel-light` or `panel panel-dark`, and renders its children inside.
5. `App` (default export, already written) nests `ThemeToggle` several levels deep. Clicking it must update the `ThemedPanel`, which sits elsewhere in the tree.
6. Two separate `ThemeProvider`s must keep separate state.

Run the tests with `npm test 04-theme`.
