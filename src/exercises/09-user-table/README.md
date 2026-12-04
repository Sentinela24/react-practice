# 09 · User table

**Topics:** derived state, filtering, sorting without mutation, pagination, `useMemo` · **Time:** 30 min

Complete `UserTable({ users, pageSize = 5 })` in `UserTable.jsx`. `users` is an array of `{ id, name, email, role }`.

## Requirements

1. Render a `<table>` with header cells `Name`, `Email`, `Role` and one row per visible user, showing name, email and role in that order.
2. **Search:** an input labelled `Search` filters users whose name **or** email contains the text. It's case-insensitive and ignores surrounding spaces.
3. **Role filter:** a `<select>` labelled `Role`. Its options are `All` followed by every distinct role in `users`, sorted alphabetically. Picking a role shows only users with that role. Search and role filter combine.
4. **Sorting:** the `Name` header contains a button `Name`. The table starts sorted by name A–Z. Each click on the button flips the direction. The `Name` header cell (`<th>`) has `aria-sort="ascending"` or `aria-sort="descending"` to match.
5. **Pagination:** show `pageSize` rows per page.
   - `Previous` and `Next` buttons, disabled on the first and last page
   - text `Page X of Y`, where Y is at least 1
   - changing the search or role filter goes back to page 1
6. **Summary:** show `Showing A-B of N users`, e.g. `Showing 6-10 of 12 users`. When nothing matches, show a single table row `No users found` and the summary `Showing 0 of 0 users`.
7. Never mutate the `users` prop.

Run the tests with `npm test 09-user`.
