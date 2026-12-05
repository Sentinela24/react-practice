import { describe, expect, test } from 'vitest'

const { groupBy, countBy, uniqBy, chunk, summarizeOrders } =
  import.meta.env.MODE === 'solutions'
    ? await import('./solution/arrayUtils.js')
    : await import('./arrayUtils.js')

// Deep-freeze test data so any mutation throws.
const freeze = (value) => {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(freeze)
    Object.freeze(value)
  }
  return value
}

const USERS = freeze([
  { id: 1, name: 'Ana', role: 'admin', age: 34 },
  { id: 2, name: 'Bruno', role: 'viewer', age: 17 },
  { id: 3, name: 'Carla', role: 'admin', age: 29 },
  { id: 4, name: 'Diogo', role: 'editor', age: 15 },
])

describe('groupBy and countBy', () => {
  test('group by property name, keeping order', () => {
    expect(groupBy(USERS, 'role')).toEqual({
      admin: [USERS[0], USERS[2]],
      viewer: [USERS[1]],
      editor: [USERS[3]],
    })
  })

  test('group by function', () => {
    const groups = groupBy(USERS, (u) => (u.age >= 18 ? 'adult' : 'minor'))
    expect(groups.adult.map((u) => u.name)).toEqual(['Ana', 'Carla'])
    expect(groups.minor.map((u) => u.name)).toEqual(['Bruno', 'Diogo'])
  })

  test('empty input gives an empty object', () => {
    expect(groupBy([], 'role')).toEqual({})
    expect(countBy([], 'role')).toEqual({})
  })

  test('countBy counts each group', () => {
    expect(countBy(USERS, 'role')).toEqual({ admin: 2, viewer: 1, editor: 1 })
    expect(countBy(['apple', 'avocado', 'banana'], (w) => w[0])).toEqual({ a: 2, b: 1 })
  })
})

describe('uniqBy', () => {
  test('keeps the first item for each key, in order', () => {
    const items = freeze([
      { id: 1, v: 'a' },
      { id: 2, v: 'b' },
      { id: 1, v: 'c' },
      { id: 3, v: 'd' },
      { id: 2, v: 'e' },
    ])
    expect(uniqBy(items, 'id').map((i) => i.v)).toEqual(['a', 'b', 'd'])
  })

  test('works with a key function', () => {
    expect(uniqBy(freeze(['Ana', 'ana', 'Bruno', 'ANA']), (s) => s.toLowerCase())).toEqual([
      'Ana',
      'Bruno',
    ])
  })
})

describe('chunk', () => {
  test('splits into chunks, last one holds the rest', () => {
    expect(chunk(freeze([1, 2, 3, 4, 5]), 2)).toEqual([[1, 2], [3, 4], [5]])
    expect(chunk(freeze([1, 2, 3, 4]), 2)).toEqual([
      [1, 2],
      [3, 4],
    ])
  })

  test('edge cases', () => {
    expect(chunk([], 3)).toEqual([])
    expect(chunk(freeze([1, 2]), 5)).toEqual([[1, 2]])
  })
})

describe('summarizeOrders', () => {
  const ORDERS = freeze([
    { customer: 'Ana', status: 'paid', items: [{ price: 10, quantity: 2 }] },
    { customer: 'Bruno', status: 'paid', items: [{ price: 0.1, quantity: 3 }] },
    {
      customer: 'Ana',
      status: 'paid',
      items: [
        { price: 4.99, quantity: 1 },
        { price: 1, quantity: 5 },
      ],
    },
    { customer: 'Carla', status: 'cancelled', items: [{ price: 999, quantity: 1 }] },
    { customer: 'Bruno', status: 'pending', items: [{ price: 50, quantity: 1 }] },
    { customer: 'Diogo', status: 'paid', items: [{ price: 0.3, quantity: 1 }] },
  ])

  test('totals paid orders per customer, sorted by total then name', () => {
    expect(summarizeOrders(ORDERS)).toEqual([
      { customer: 'Ana', orders: 2, total: 29.99 },
      { customer: 'Bruno', orders: 1, total: 0.3 },
      { customer: 'Diogo', orders: 1, total: 0.3 },
    ])
  })

  test('no paid orders gives an empty array', () => {
    expect(summarizeOrders([])).toEqual([])
    expect(summarizeOrders([ORDERS[3]])).toEqual([])
  })
})
