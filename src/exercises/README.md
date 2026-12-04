# React coding practice (TestDome / CoderPad style)

Each folder has a task (`README.md`), a starter component for you to complete, and hidden-test-style tests. Solutions are in each `solution/` folder; try not to peek until you're done.

| #   | Exercise            | Topics                                                              | Time   |
| --- | ------------------- | ------------------------------------------------------------------- | ------ |
| 01  | Signup form         | controlled inputs, validation, submit, derived state                | 20 min |
| 02  | User profile        | `useEffect` data fetching, loading/error, retry, race conditions    | 20 min |
| 03  | Shopping cart       | `useReducer`, immutable updates, derived totals                     | 25 min |
| 04  | Theme context       | `createContext`/`useContext`, custom hook, prop drilling            | 20 min |
| 05  | Stopwatch           | intervals, effect cleanup, stale closures                           | 20 min |
| 06  | Bug hunt            | debugging: mutation, duplicated state, keys, uncontrolled inputs    | 20 min |
| 07  | Focus and refs      | `useRef` on DOM elements, focus management, keyboard events         | 25 min |
| 08  | Product voting      | callbacks to a parent, derived sorting, `React.memo`, `useCallback` | 25 min |
| 09  | User table          | search, filter, sort, pagination, `useMemo`                         | 30 min |
| 10  | Modal with a portal | `createPortal`, global listeners, focus return and trapping         | 30 min |

## Commands

```bash
npm install                  # once, to get the test tools
npm test 03-shopping         # run one exercise's tests against YOUR code (watch mode)
npm test                     # run everything
npm run test:solutions       # run the tests against the reference solutions
npm run dev                  # try your components in the browser (pick one from the dropdown)
```

## How to practise like the real thing

- Set a timer for the time in the table.
- Write your solution from the README only, without running the tests, like a real hidden-test platform. Run them when you think you're done.
- Then compare with `solution/` and read the comments there.
