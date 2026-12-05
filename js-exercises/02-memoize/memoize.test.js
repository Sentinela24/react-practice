import { expect, test, vi } from 'vitest'

const { memoize } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/memoize.js')
    : await import('./memoize.js')

test('caches by the first argument', () => {
  const square = vi.fn((n) => n * n)
  const fast = memoize(square)
  expect(fast(4)).toBe(16)
  expect(fast(4)).toBe(16)
  expect(fast(5)).toBe(25)
  expect(square).toHaveBeenCalledTimes(2)
})

test('different types and object references are different keys', () => {
  const fn = vi.fn((x) => typeof x)
  const fast = memoize(fn)
  fast(1)
  fast('1')
  const obj = {}
  fast(obj)
  fast(obj)
  fast({})
  expect(fn).toHaveBeenCalledTimes(4)
})

test('caches undefined results', () => {
  const fn = vi.fn(() => undefined)
  const fast = memoize(fn)
  fast('a')
  fast('a')
  expect(fn).toHaveBeenCalledTimes(1)
})

test('uses the resolver to build the key', () => {
  const add = vi.fn((a, b) => a + b)
  const fast = memoize(add, (a, b) => `${a},${b}`)
  expect(fast(1, 2)).toBe(3)
  expect(fast(1, 3)).toBe(4)
  expect(fast(1, 2)).toBe(3)
  expect(add).toHaveBeenCalledTimes(2)
})

test('passes all arguments and this to fn', () => {
  const obj = {
    base: 10,
    calc: memoize(function (a, b) {
      return this.base + a + b
    }),
  }
  expect(obj.calc(1, 2)).toBe(13)
})

test('exposes the cache as a Map that can be cleared', () => {
  const fn = vi.fn((n) => n)
  const fast = memoize(fn)
  fast(1)
  expect(fast.cache).toBeInstanceOf(Map)
  expect(fast.cache.get(1)).toBe(1)
  fast.cache.clear()
  fast(1)
  expect(fn).toHaveBeenCalledTimes(2)
})
