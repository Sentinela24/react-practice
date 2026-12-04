# 02 · User profile (async data)

**Topics:** `useEffect`, async calls, loading/error states, race conditions · **Time:** 20 min

Complete the `UserProfile` component in `UserProfile.jsx`. It receives:

- `userId`: the id of the user to show
- `fetchUser(id)`: a function that returns a Promise. It resolves to `{ name, email }` or rejects with an error.

## Requirements

1. When the component mounts, and every time `userId` changes, call `fetchUser(userId)` once.
2. While a request is pending, render only `<p>Loading...</p>`.
3. When it resolves, render the name in an `<h2>` and the email in a `<p>`.
4. When it rejects, render `<p>Failed to load user</p>` and a `Retry` button. Clicking `Retry` requests the same user again, showing `Loading...` while it waits.
5. **Race condition:** if `userId` changes while an earlier request is still pending, the earlier response must never be shown, even if it arrives last.

Run the tests with `npm test 02-user`.
