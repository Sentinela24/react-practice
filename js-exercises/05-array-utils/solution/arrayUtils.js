// Turn 'role' or (item) => ... into a function, so every helper handles both the same way.
const toKeyFn = (keyOrFn) => (typeof keyOrFn === 'function' ? keyOrFn : (item) => item[keyOrFn])

export function groupBy(items, keyOrFn) {
  const getKey = toKeyFn(keyOrFn)
  return items.reduce((groups, item) => {
    const key = getKey(item)
    // Mutating `groups` is fine: it's the new object we're building, not the input.
    ;(groups[key] ??= []).push(item)
    return groups
  }, {})
}

export function countBy(items, keyOrFn) {
  const getKey = toKeyFn(keyOrFn)
  return items.reduce((counts, item) => {
    const key = getKey(item)
    counts[key] = (counts[key] ?? 0) + 1
    return counts
  }, {})
}

export function uniqBy(items, keyOrFn) {
  const getKey = toKeyFn(keyOrFn)
  const seen = new Set() // O(1) lookups, so this stays O(n)
  return items.filter((item) => {
    const key = getKey(item)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function chunk(items, size) {
  const chunks = []
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size))
  }
  return chunks
}

export function summarizeOrders(orders) {
  const byCustomer = new Map()

  for (const order of orders) {
    if (order.status !== 'paid') continue
    const orderTotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const summary = byCustomer.get(order.customer) ?? {
      customer: order.customer,
      orders: 0,
      total: 0,
    }
    summary.orders += 1
    summary.total += orderTotal
    byCustomer.set(order.customer, summary)
  }

  return (
    [...byCustomer.values()]
      // Round at the end, not per item: 0.1 * 3 is 0.30000000000000004 in floating point.
      .map((s) => ({ ...s, total: Math.round(s.total * 100) / 100 }))
      .sort((a, b) => b.total - a.total || a.customer.localeCompare(b.customer))
  )
}
