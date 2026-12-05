import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

const { sleep, promiseAll, withTimeout, retry, mapWithConcurrency } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/promises.js')
    : await import('./promises.js')

beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

// Resolves with `value` after `ms` (fake) milliseconds.
const later = (value, ms) => new Promise((resolve) => setTimeout(() => resolve(value), ms))
const failLater = (error, ms) => new Promise((_, reject) => setTimeout(() => reject(error), ms))

// Tracks whether a promise has settled, without awaiting it.
const track = (promise) => {
  const state = { settled: false, value: undefined, error: undefined }
  promise.then(
    (value) => Object.assign(state, { settled: true, value }),
    (error) => Object.assign(state, { settled: true, error }),
  )
  return state
}

describe('sleep', () => {
  test('resolves after ms', async () => {
    const state = track(sleep(100))
    await vi.advanceTimersByTimeAsync(99)
    expect(state.settled).toBe(false)
    await vi.advanceTimersByTimeAsync(1)
    expect(state.settled).toBe(true)
  })
})

describe('promiseAll', () => {
  // Calls promiseAll while the built-ins throw, then restores them straight
  // away (the test runner itself needs them).
  const ownPromiseAll = (values) => {
    const spies = ['all', 'allSettled', 'race', 'any'].map((method) =>
      vi.spyOn(Promise, method).mockImplementation(() => {
        throw new Error(`Promise.${method} is not allowed`)
      }),
    )
    try {
      return promiseAll(values)
    } finally {
      spies.forEach((spy) => spy.mockRestore())
    }
  }

  test('keeps the original order and accepts plain values', async () => {
    const result = ownPromiseAll([later('slow', 300), 'plain', later('fast', 100)])
    await vi.advanceTimersByTimeAsync(300)
    await expect(result).resolves.toEqual(['slow', 'plain', 'fast'])
  })

  test('empty input resolves with []', async () => {
    await expect(ownPromiseAll([])).resolves.toEqual([])
  })

  test('rejects as soon as one promise rejects', async () => {
    const state = track(ownPromiseAll([later('a', 1000), failLater(new Error('nope'), 100)]))
    await vi.advanceTimersByTimeAsync(100)
    expect(state.settled).toBe(true)
    expect(state.error.message).toBe('nope')
  })
})

describe('withTimeout', () => {
  test('resolves with the value when the promise is fast enough', async () => {
    const result = withTimeout(later('ok', 50), 100)
    await vi.advanceTimersByTimeAsync(50)
    await expect(result).resolves.toBe('ok')
    expect(vi.getTimerCount()).toBe(0) // the timeout timer was cleared
  })

  test('rejects with Timeout when too slow', async () => {
    const state = track(withTimeout(later('late', 500), 100))
    await vi.advanceTimersByTimeAsync(100)
    expect(state.error).toBeInstanceOf(Error)
    expect(state.error.message).toBe('Timeout')
  })

  test('passes through the promise rejection', async () => {
    const state = track(withTimeout(failLater(new Error('bad'), 10), 100))
    await vi.advanceTimersByTimeAsync(10)
    expect(state.error.message).toBe('bad')
  })
})

describe('retry', () => {
  test('retries after delay until it succeeds', async () => {
    const fn = vi
      .fn()
      .mockRejectedValueOnce(new Error('1'))
      .mockRejectedValueOnce(new Error('2'))
      .mockResolvedValueOnce('done')
    const state = track(retry(fn, { retries: 3, delay: 100 }))

    await vi.advanceTimersByTimeAsync(0)
    expect(fn).toHaveBeenCalledTimes(1)
    await vi.advanceTimersByTimeAsync(99)
    expect(fn).toHaveBeenCalledTimes(1) // still waiting for the delay
    await vi.advanceTimersByTimeAsync(1)
    expect(fn).toHaveBeenCalledTimes(2)
    await vi.advanceTimersByTimeAsync(100)
    expect(fn).toHaveBeenCalledTimes(3)
    expect(state.value).toBe('done')
  })

  test('rejects with the last error after retries + 1 attempts', async () => {
    let attempt = 0
    const fn = vi.fn(() => Promise.reject(new Error(`fail ${++attempt}`)))
    const state = track(retry(fn, { retries: 2, delay: 50 }))
    await vi.advanceTimersByTimeAsync(1000)
    expect(fn).toHaveBeenCalledTimes(3)
    expect(state.error.message).toBe('fail 3')
  })
})

describe('mapWithConcurrency', () => {
  test('never runs more than limit at once, keeps order', async () => {
    let active = 0
    let maxActive = 0
    const fn = vi.fn(async (ms, index) => {
      active++
      maxActive = Math.max(maxActive, active)
      await later(null, ms)
      active--
      return `${index}:${ms}`
    })
    const result = mapWithConcurrency([300, 100, 200, 50, 10], 2, fn)
    await vi.advanceTimersByTimeAsync(1000)
    await expect(result).resolves.toEqual(['0:300', '1:100', '2:200', '3:50', '4:10'])
    expect(maxActive).toBe(2)
    expect(fn).toHaveBeenCalledTimes(5)
  })

  test('starts the next item as soon as a slot frees up', async () => {
    const started = []
    const fn = async (ms, index) => {
      started.push(index)
      await later(null, ms)
    }
    mapWithConcurrency([100, 500, 100], 2, fn)
    await vi.advanceTimersByTimeAsync(0)
    expect(started).toEqual([0, 1])
    await vi.advanceTimersByTimeAsync(100)
    expect(started).toEqual([0, 1, 2]) // didn't wait for the slow 500ms item
  })

  test('rejects if any call rejects', async () => {
    const fn = (x) => (x === 2 ? Promise.reject(new Error('item 2')) : later(x, 10))
    const state = track(mapWithConcurrency([1, 2, 3], 2, fn))
    await vi.advanceTimersByTimeAsync(100)
    expect(state.error.message).toBe('item 2')
  })

  test('empty input resolves with []', async () => {
    await expect(mapWithConcurrency([], 3, async () => 1)).resolves.toEqual([])
  })
})
