// `seen` maps each original object to its copy. It handles circular references
// (an object we're already copying returns its copy instead of recursing forever)
// and shared references (the same original always maps to the same copy).
// A WeakMap doesn't keep the originals alive after we're done.
export function deepClone(value, seen = new WeakMap()) {
  // Primitives and functions are returned as they are.
  if (value === null || typeof value !== 'object') return value

  if (seen.has(value)) return seen.get(value)

  if (value instanceof Date) return new Date(value.getTime())

  if (value instanceof Map) {
    const copy = new Map()
    seen.set(value, copy) // register BEFORE recursing, or cycles never resolve
    for (const [k, v] of value) copy.set(deepClone(k, seen), deepClone(v, seen))
    return copy
  }

  if (value instanceof Set) {
    const copy = new Set()
    seen.set(value, copy)
    for (const v of value) copy.add(deepClone(v, seen))
    return copy
  }

  const copy = Array.isArray(value) ? [] : {}
  seen.set(value, copy)
  for (const key of Object.keys(value)) {
    copy[key] = deepClone(value[key], seen)
  }
  return copy
}
