export function flattenArray(items, depth = Infinity) {
  const result = []
  for (const item of items) {
    if (Array.isArray(item) && depth > 0) {
      // Recurse one level shallower, then copy the results in.
      result.push(...flattenArray(item, depth - 1))
    } else {
      result.push(item)
    }
  }
  return result
}

// Plain objects only: a Date, Map or class instance is a leaf.
const isPlainObject = (value) =>
  value !== null && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype

export function flattenObject(obj, prefix = '', result = {}) {
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key
    const isContainer = Array.isArray(value) || isPlainObject(value)
    if (isContainer && Object.keys(value).length > 0) {
      flattenObject(value, path, result) // Object.entries gives arrays '0', '1', ... keys
    } else {
      result[path] = value
    }
  }
  return result
}

export function unflattenObject(flat) {
  const result = {}
  for (const [path, value] of Object.entries(flat)) {
    const keys = path.split('.')
    let node = result
    keys.forEach((key, i) => {
      if (i === keys.length - 1) {
        node[key] = value
        return
      }
      // Create the next level if it doesn't exist yet: an array when the
      // NEXT segment is an index, otherwise an object.
      node[key] ??= /^\d+$/.test(keys[i + 1]) ? [] : {}
      node = node[key]
    })
  }
  return result
}
