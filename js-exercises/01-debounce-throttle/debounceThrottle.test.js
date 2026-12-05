import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

const { debounce, throttle } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/debounceThrottle.js')
    : await import('./debounceThrottle.js')

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

describe('debounce', () => {
  test('calls fn once, wait ms after the last call', () => {
    const fn = vi.fn()
    const debounced = debounce(fn, 100)
    debounced()
    vi.advanceTimersByTime(50)
    debounced()
    vi.advanceTimersByTime(50)
    debounced()
    vi.advanceTimersByTime(99)
    expect(fn).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(fn).toHaveBeenCalledTimes(1)
  })

  test('uses the arguments of the last call', () => {
    const fn = vi.fn()
    const debounced = debounce(fn, 100)
    debounced('a', 1)
    debounced('b', 2)
    vi.advanceTimersByTime(100)
    expect(fn).toHaveBeenCalledWith('b', 2)
  })

  test('keeps this', () => {
    const obj = { value: 42, seen: null }
    obj.save = debounce(function () {
      obj.seen = this.value
    }, 10)
    obj.save()
    vi.advanceTimersByTime(10)
    expect(obj.seen).toBe(42)
  })

  test('works again after firing', () => {
    const fn = vi.fn()
    const debounced = debounce(fn, 100)
    debounced(1)
    vi.advanceTimersByTime(100)
    debounced(2)
    vi.advanceTimersByTime(100)
    expect(fn.mock.calls).toEqual([[1], [2]])
  })

  test('cancel drops the pending call', () => {
    const fn = vi.fn()
    const debounced = debounce(fn, 100)
    debounced()
    debounced.cancel()
    vi.advanceTimersByTime(200)
    expect(fn).not.toHaveBeenCalled()
  })
})

describe('throttle', () => {
  test('runs immediately, then ignores calls within wait', () => {
    const fn = vi.fn()
    const throttled = throttle(fn, 100)
    throttled(1)
    expect(fn).toHaveBeenCalledWith(1)
    throttled(2)
    vi.advanceTimersByTime(50)
    throttled(3)
    expect(fn).toHaveBeenCalledTimes(1)
  })

  test('runs again once wait has passed', () => {
    const fn = vi.fn()
    const throttled = throttle(fn, 100)
    throttled(1)
    vi.advanceTimersByTime(100)
    throttled(2)
    expect(fn.mock.calls).toEqual([[1], [2]])
  })

  test('keeps this', () => {
    const obj = { value: 7, seen: null }
    obj.log = throttle(function () {
      obj.seen = this.value
    }, 100)
    obj.log()
    expect(obj.seen).toBe(7)
  })
})
