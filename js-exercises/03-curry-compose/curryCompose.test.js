import { describe, expect, test, vi } from 'vitest'

const { curry, compose, pipe } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/curryCompose.js')
    : await import('./curryCompose.js')

describe('curry', () => {
  const add3 = (a, b, c) => a + b + c

  test('accepts arguments in any grouping', () => {
    const curried = curry(add3)
    expect(curried(1)(2)(3)).toBe(6)
    expect(curried(1, 2)(3)).toBe(6)
    expect(curried(1)(2, 3)).toBe(6)
    expect(curried(1, 2, 3)).toBe(6)
  })

  test('partial applications are independent and reusable', () => {
    const curried = curry(add3)
    const add1 = curried(1)
    expect(add1(2)(3)).toBe(6)
    expect(add1(10)(10)).toBe(21)
    const add1and2 = add1(2)
    expect(add1and2(0)).toBe(3)
    expect(add1and2(7)).toBe(10)
  })

  test('only calls fn once all arguments are in', () => {
    const fn = vi.fn((a, b) => a * b)
    const curried = curry(fn)
    const partial = curried(3)
    expect(fn).not.toHaveBeenCalled()
    expect(partial(4)).toBe(12)
    expect(fn).toHaveBeenCalledTimes(1)
  })

  test('a function with no parameters is called straight away', () => {
    expect(curry(() => 'done')()).toBe('done')
  })
})

describe('compose and pipe', () => {
  const double = (x) => x * 2
  const inc = (x) => x + 1
  const add = (a, b) => a + b

  test('compose runs right to left', () => {
    expect(compose(double, inc)(5)).toBe(12) // double(inc(5))
  })

  test('pipe runs left to right', () => {
    expect(pipe(double, inc)(5)).toBe(11) // inc(double(5))
  })

  test('the first function to run can take several arguments', () => {
    expect(compose(double, add)(2, 3)).toBe(10)
    expect(pipe(add, double)(2, 3)).toBe(10)
  })

  test('with no functions, return the input', () => {
    expect(compose()(7)).toBe(7)
    expect(pipe()(7)).toBe(7)
  })
})
