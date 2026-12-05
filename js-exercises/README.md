# Plain JavaScript practice

The JavaScript tasks that usually come with React assessments: utility functions you're asked to write from scratch, async code, "what does this log?" questions and algorithm warm-ups. Each folder has a task (`README.md`), a starter file, tests and a commented `solution/`.

| #   | Exercise              | Topics                                                       | Time   |
| --- | --------------------- | ------------------------------------------------------------ | ------ |
| 01  | Debounce and throttle | closures, timers, `this`/arguments forwarding                | 15 min |
| 02  | Memoize               | closures, `Map`, caching                                     | 10 min |
| 03  | Curry, compose, pipe  | higher-order functions, `fn.length`, `reduce`                | 15 min |
| 04  | Deep clone            | recursion, `Date`/`Map`/`Set`, circular references           | 20 min |
| 05  | Array utilities       | `groupBy`, `countBy`, `uniqBy`, `chunk`, data transformation | 25 min |
| 06  | Flatten               | recursion, flatten arrays, flatten/unflatten objects         | 20 min |
| 07  | Event emitter         | classes, observer pattern, `once`, unsubscribe               | 20 min |
| 08  | Promises              | `promiseAll`, timeouts, retry, concurrency limits            | 30 min |
| 09  | Predict the output    | event loop, `this`, closures, hoisting, coercion, references | 20 min |
| 10  | Algorithms            | stacks, hash maps, sliding window, intervals, Big-O          | 35 min |

## Commands

```bash
npm test 04-deep         # run one exercise against YOUR code (watch mode)
npm test js-exercises    # run all the JS exercises
npm run test:solutions   # run every test against the reference solutions
```

Same approach as the React exercises: set a timer, solve from the README only, run the tests at the end, then read the solution's comments.
