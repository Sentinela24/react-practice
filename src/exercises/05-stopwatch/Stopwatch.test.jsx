import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

const { default: Stopwatch } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/Stopwatch.jsx')
    : await import('./Stopwatch.jsx')

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

const tick = (seconds) => act(() => vi.advanceTimersByTime(seconds * 1000))
const timer = () => screen.getByRole('timer')
const click = (name) => fireEvent.click(screen.getByRole('button', { name }))

test('starts at 00:00 and does not tick until started', () => {
  render(<Stopwatch />)
  expect(timer()).toHaveTextContent('00:00')
  tick(3)
  expect(timer()).toHaveTextContent('00:00')
})

test('counts up every second once started', () => {
  render(<Stopwatch />)
  click('Start')
  expect(screen.getByRole('button', { name: 'Stop' })).toBeInTheDocument()
  tick(1)
  expect(timer()).toHaveTextContent('00:01')
  tick(4)
  expect(timer()).toHaveTextContent('00:05')
})

test('formats minutes and seconds', () => {
  render(<Stopwatch />)
  click('Start')
  tick(65)
  expect(timer()).toHaveTextContent('01:05')
})

test('stop pauses and start resumes', () => {
  render(<Stopwatch />)
  click('Start')
  tick(3)
  click('Stop')
  tick(10)
  expect(timer()).toHaveTextContent('00:03')
  click('Start')
  tick(2)
  expect(timer()).toHaveTextContent('00:05')
})

test('reset stops the clock and clears time and laps', () => {
  render(<Stopwatch />)
  click('Start')
  tick(4)
  click('Lap')
  click('Reset')
  expect(timer()).toHaveTextContent('00:00')
  expect(screen.queryAllByRole('listitem')).toHaveLength(0)
  expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument()
  tick(5)
  expect(timer()).toHaveTextContent('00:00')
})

test('laps record the current time in order; Lap is disabled while stopped', () => {
  render(<Stopwatch />)
  expect(screen.getByRole('button', { name: 'Lap' })).toBeDisabled()
  click('Start')
  tick(2)
  click('Lap')
  tick(3)
  click('Lap')
  const laps = within(screen.getByRole('list')).getAllByRole('listitem')
  expect(laps.map((li) => li.textContent)).toEqual(['00:02', '00:05'])
  click('Stop')
  expect(screen.getByRole('button', { name: 'Lap' })).toBeDisabled()
})

test('never runs more than one interval', () => {
  render(<Stopwatch />)
  for (let i = 0; i < 3; i++) {
    click('Start')
    click('Stop')
  }
  click('Start')
  expect(vi.getTimerCount()).toBe(1)
  tick(3)
  expect(timer()).toHaveTextContent('00:03')
})

test('cleans up the interval on unmount', () => {
  const { unmount } = render(<Stopwatch />)
  click('Start')
  unmount()
  expect(vi.getTimerCount()).toBe(0)
})
