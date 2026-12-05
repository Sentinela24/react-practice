import { describe, expect, test } from 'vitest'

const { flattenArray, flattenObject, unflattenObject } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/flatten.js')
    : await import('./flatten.js')

describe('flattenArray', () => {
  test('flattens fully by default', () => {
    expect(flattenArray([1, [2, [3, [4]]], 5])).toEqual([1, 2, 3, 4, 5])
  })

  test('respects depth', () => {
    expect(flattenArray([1, [2, [3, [4]]]], 1)).toEqual([1, 2, [3, [4]]])
    expect(flattenArray([1, [2, [3, [4]]]], 2)).toEqual([1, 2, 3, [4]])
    expect(flattenArray([1, [2]], 0)).toEqual([1, [2]])
  })

  test('does not mutate the input', () => {
    const input = Object.freeze([1, Object.freeze([2, 3])])
    expect(flattenArray(input)).toEqual([1, 2, 3])
  })

  test('does not use the built-in flat', () => {
    const original = Array.prototype.flat
    Array.prototype.flat = () => {
      throw new Error('flat is not allowed')
    }
    try {
      expect(flattenArray([[1], [[2]]])).toEqual([1, 2])
    } finally {
      Array.prototype.flat = original
    }
  })
})

describe('flattenObject', () => {
  test('builds dot paths, using indexes for arrays', () => {
    expect(
      flattenObject({ user: { name: 'Ana', tags: ['a', 'b'] }, active: true, n: null }),
    ).toEqual({ 'user.name': 'Ana', 'user.tags.0': 'a', 'user.tags.1': 'b', active: true, n: null })
  })

  test('arrays of objects', () => {
    expect(flattenObject({ items: [{ id: 1 }, { id: 2 }] })).toEqual({
      'items.0.id': 1,
      'items.1.id': 2,
    })
  })

  test('Dates are leaves; empty objects and arrays are kept', () => {
    const date = new Date(0)
    expect(flattenObject({ when: date, a: {}, b: [] })).toEqual({ when: date, a: {}, b: [] })
  })
})

describe('unflattenObject', () => {
  test('rebuilds objects and arrays', () => {
    expect(
      unflattenObject({ 'user.name': 'Ana', 'user.tags.0': 'a', 'user.tags.1': 'b', active: true }),
    ).toEqual({ user: { name: 'Ana', tags: ['a', 'b'] }, active: true })
  })

  test('round-trips with flattenObject', () => {
    const original = { a: { b: [{ c: 1 }, { d: [2, 3] }] }, e: 'x' }
    expect(unflattenObject(flattenObject(original))).toEqual(original)
  })
})
