import { act, render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

const {
  default: App,
  ThemeProvider,
  ThemedPanel,
  ThemeToggle,
  useTheme,
} = import.meta.env.MODE === 'solutions'
  ? await import('./solution/Theme.jsx')
  : await import('./Theme.jsx')

const panel = () => screen.getByText('Hello from the panel').closest('div')

test('starts light by default', () => {
  render(<App />)
  expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument()
  expect(panel()).toHaveClass('panel', 'panel-light')
})

test('respects initialTheme', () => {
  render(<App initialTheme="dark" />)
  expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()
  expect(panel()).toHaveClass('panel', 'panel-dark')
})

test('the nested toggle updates the panel elsewhere in the tree', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
  expect(panel()).toHaveClass('panel-dark')
  expect(panel()).not.toHaveClass('panel-light')
  await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
  expect(panel()).toHaveClass('panel-light')
})

test('useTheme returns the theme and a toggle function', () => {
  const { result } = renderHook(() => useTheme(), {
    wrapper: ({ children }) => <ThemeProvider initialTheme="dark">{children}</ThemeProvider>,
  })
  expect(result.current.theme).toBe('dark')
  act(() => result.current.toggleTheme())
  expect(result.current.theme).toBe('light')
})

test('useTheme throws outside a provider', () => {
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
  expect(() => renderHook(() => useTheme())).toThrow('useTheme must be used within a ThemeProvider')
  consoleError.mockRestore()
})

test('separate providers keep separate state', async () => {
  const user = userEvent.setup()
  render(
    <>
      <ThemeProvider>
        <ThemeToggle />
        <ThemedPanel>first</ThemedPanel>
      </ThemeProvider>
      <ThemeProvider>
        <ThemedPanel>second</ThemedPanel>
      </ThemeProvider>
    </>,
  )
  await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
  expect(screen.getByText('first')).toHaveClass('panel-dark')
  expect(screen.getByText('second')).toHaveClass('panel-light')
})
