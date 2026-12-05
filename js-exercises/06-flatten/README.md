# 06 · Flatten arrays and objects

**Topics:** recursion, `Array.isArray`, object traversal · **Time:** 20 min

Implement three functions in `flatten.js`. Don't use `Array.prototype.flat` or `flatMap`.

## `flattenArray(items, depth = Infinity)`

Flattens nested arrays up to `depth` levels.

```js
flattenArray([1, [2, [3, [4]]]]) // [1, 2, 3, 4]
flattenArray([1, [2, [3, [4]]]], 1) // [1, 2, [3, [4]]]
```

## `flattenObject(obj)`

Turns a nested object into a flat object whose keys are dot-separated paths. Arrays use their indexes as path segments.

```js
flattenObject({ user: { name: 'Ana', tags: ['a', 'b'] }, active: true })
// { 'user.name': 'Ana', 'user.tags.0': 'a', 'user.tags.1': 'b', active: true }
```

- Values that aren't plain objects or arrays (strings, numbers, `null`, `Date`s…) are leaves.
- Empty objects and empty arrays are kept as leaves: `{ a: {} }` becomes `{ a: {} }`, `{ a: [] }` becomes `{ a: [] }`.

## `unflattenObject(flat)`

The reverse of `flattenObject`: rebuilds the nested object. A path segment made only of digits creates an **array** at that level, anything else creates an object.

```js
unflattenObject({ 'user.name': 'Ana', 'user.tags.0': 'a' })
// { user: { name: 'Ana', tags: ['a'] } }
```

Run the tests with `npm test 06-flatten`.
