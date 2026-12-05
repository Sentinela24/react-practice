# 08 · Promises

**Topics:** creating promises, `async`/`await`, error handling, timers · **Time:** 30 min

Implement the functions in `promises.js`. Don't use `Promise.all`, `Promise.allSettled`, `Promise.race` or `Promise.any` in `promiseAll`; the point is to build it yourself. The other functions may use anything.

## `sleep(ms)`

Returns a promise that resolves (with `undefined`) after `ms` milliseconds.

## `promiseAll(values)`

Your own version of `Promise.all`:

- resolves with an array of results **in the same order as `values`**, even if later promises finish first
- values that aren't promises count as already resolved
- rejects as soon as any promise rejects, with that error
- `promiseAll([])` resolves with `[]`

## `withTimeout(promise, ms)`

Resolves or rejects the same way as `promise`, unless `ms` milliseconds pass first. Then it rejects with `new Error('Timeout')`. When `promise` settles first, the timer is cleared.

## `retry(fn, { retries, delay })`

Calls the async function `fn()`. If its promise rejects, waits `delay` ms and tries again, up to `retries` extra attempts (so at most `retries + 1` calls in total).

- resolves with the first successful result
- if every attempt fails, rejects with the **last** error

## `mapWithConcurrency(items, limit, fn)`

Calls the async `fn(item, index)` for every item, but with at most `limit` calls running at the same time. Resolves with the results in the same order as `items`. If any call rejects, reject with that error.

Run the tests with `npm test 08-promises`.
