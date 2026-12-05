# 03 · Curry, compose and pipe

**Topics:** higher-order functions, closures, `fn.length`, `reduce` · **Time:** 15 min

Implement three functions in `curryCompose.js`.

## `curry(fn)`

Returns a curried version of `fn`. It keeps collecting arguments until it has at least `fn.length` of them, then calls `fn` with all of them.

```js
const add3 = (a, b, c) => a + b + c
const curried = curry(add3)
curried(1)(2)(3) // 6
curried(1, 2)(3) // 6
curried(1)(2, 3) // 6
curried(1, 2, 3) // 6
```

Each partial call returns a **new** function, so partial results can be reused:

```js
const add1 = curried(1)
add1(2)(3) // 6
add1(10)(10) // 21
```

## `compose(...fns)` and `pipe(...fns)`

Both return a function that passes a value through every function in `fns`.

- `compose` runs them **right to left**: `compose(f, g, h)(x)` is `f(g(h(x)))`
- `pipe` runs them **left to right**: `pipe(f, g, h)(x)` is `h(g(f(x)))`
- the first function to run may take several arguments. The rest take one.
- with no functions, both return the first argument unchanged

Run the tests with `npm test 03-curry`.
