# 02 · Memoize

**Topics:** closures, `Map`, caching, `this` · **Time:** 10 min

Implement `memoize(fn, resolver)` in `memoize.js`. It returns a function that caches `fn`'s results.

1. The cache key is the **first argument**, or `resolver(...args)` if a `resolver` is given.
2. Calling with a key that's already cached returns the cached result without calling `fn`.
3. Keys are compared like `Map` keys: `1` and `'1'` are different keys, and objects are compared by reference.
4. `undefined` is a valid cached result. A function that returns `undefined` is still only called once per key.
5. `fn` is called with all the arguments and the same `this` as the memoized function.
6. The memoized function has a `cache` property: the `Map` used for caching. Clearing it (`memoized.cache.clear()`) forces fresh calls.

Run the tests with `npm test 02-memoize`.
