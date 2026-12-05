# 04 · Deep clone

**Topics:** recursion, type checks, references vs values, circular references · **Time:** 20 min

Implement `deepClone(value)` in `deepClone.js` **without** using `structuredClone` or `JSON.parse(JSON.stringify(...))`.

1. Primitives (numbers, strings, booleans, `null`, `undefined`, symbols, bigints) are returned as they are.
2. Arrays and plain objects are copied deeply: changing anything in the clone, at any depth, never affects the original.
3. `Date` objects become new `Date`s with the same time.
4. `Map` and `Set` become new `Map`s and `Set`s, with their values (and `Map` keys) cloned deeply too.
5. Functions are kept as the same reference, not copied.
6. **Circular references** are preserved instead of causing infinite recursion. If an object contains itself, the clone contains the clone. If the same object appears twice, the clone has the same copy twice.

Run the tests with `npm test 04-deep`.

> Why not `JSON.parse(JSON.stringify(x))`? It turns `Date`s into strings, drops `undefined` and functions, turns `Map`/`Set` into `{}`, and throws on circular references. Knowing that is a common multiple-choice question too.
