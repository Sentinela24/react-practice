export function memoize(fn, resolver) {
  function memoized(...args) {
    const key = resolver ? resolver.apply(this, args) : args[0]
    // has() rather than checking the value, so cached `undefined` still counts as a hit.
    if (memoized.cache.has(key)) return memoized.cache.get(key)
    const result = fn.apply(this, args)
    memoized.cache.set(key, result)
    return result
  }

  // A Map, not a plain object: object keys would all turn into strings,
  // so 1 and '1' would collide and every object would become '[object Object]'.
  memoized.cache = new Map()
  return memoized
}
