import { expect, test } from 'vitest'

const { deepClone } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/deepClone.js')
    : await import('./deepClone.js')

test('returns primitives unchanged', () => {
  const sym = Symbol('s')
  for (const value of [1, 'a', true, null, undefined, sym, 10n]) {
    expect(deepClone(value)).toBe(value)
  }
})

test('deeply copies objects and arrays', () => {
  const original = { name: 'Ana', tags: ['a', 'b'], address: { city: 'Braga', geo: [41.5, -8.4] } }
  const copy = deepClone(original)
  expect(copy).toEqual(original)
  expect(copy).not.toBe(original)
  expect(copy.tags).not.toBe(original.tags)
  expect(copy.address.geo).not.toBe(original.address.geo)

  copy.address.city = 'Porto'
  copy.tags.push('c')
  expect(original.address.city).toBe('Braga')
  expect(original.tags).toEqual(['a', 'b'])
})

test('keeps arrays as arrays', () => {
  const copy = deepClone([1, [2, [3]]])
  expect(Array.isArray(copy)).toBe(true)
  expect(Array.isArray(copy[1][1])).toBe(true)
  expect(copy).toEqual([1, [2, [3]]])
})

test('clones Dates', () => {
  const date = new Date('2026-01-15T10:00:00Z')
  const copy = deepClone({ when: date })
  expect(copy.when).toBeInstanceOf(Date)
  expect(copy.when).not.toBe(date)
  expect(copy.when.getTime()).toBe(date.getTime())
})

test('clones Maps and Sets deeply', () => {
  const key = { id: 1 }
  const map = new Map([[key, { score: 5 }]])
  const set = new Set([{ x: 1 }])
  const copy = deepClone({ map, set })

  expect(copy.map).toBeInstanceOf(Map)
  expect(copy.map).not.toBe(map)
  const [[copiedKey, copiedValue]] = [...copy.map]
  expect(copiedKey).toEqual(key)
  expect(copiedKey).not.toBe(key)
  expect(copiedValue).not.toBe(map.get(key))
  expect(copiedValue).toEqual({ score: 5 })

  expect(copy.set).toBeInstanceOf(Set)
  const [item] = [...copy.set]
  expect(item).toEqual({ x: 1 })
  expect(item).not.toBe([...set][0])
})

test('keeps functions by reference', () => {
  const fn = () => 1
  expect(deepClone({ fn }).fn).toBe(fn)
})

test('handles circular references', () => {
  const node = { name: 'root', children: [] }
  node.self = node
  node.children.push({ parent: node })

  const copy = deepClone(node)
  expect(copy).not.toBe(node)
  expect(copy.self).toBe(copy)
  expect(copy.children[0].parent).toBe(copy)
})

test('the same object twice becomes the same copy twice', () => {
  const shared = { n: 1 }
  const copy = deepClone({ a: shared, b: shared })
  expect(copy.a).toBe(copy.b)
  expect(copy.a).not.toBe(shared)
})
