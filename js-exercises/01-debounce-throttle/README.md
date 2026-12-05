# 01 · Debounce and throttle

**Topics:** closures, timers, `this` and `arguments` forwarding · **Time:** 15 min

Implement both functions in `debounceThrottle.js`.

## `debounce(fn, wait)`

Returns a new function that delays calling `fn` until `wait` ms have passed since the **last** call.

1. Calling the debounced function several times within `wait` ms results in **one** call to `fn`, `wait` ms after the last call.
2. `fn` receives the arguments of the **last** call, and the same `this` the debounced function was called with.
3. The returned function has a `cancel()` method that drops any pending call.

## `throttle(fn, wait)`

Returns a new function that calls `fn` **at most once every `wait` ms**.

1. The first call runs `fn` immediately, with its arguments and `this`.
2. Further calls within `wait` ms of that run are ignored.
3. Once `wait` ms have passed, the next call runs `fn` immediately again.

Run the tests with `npm test 01-debounce`.
