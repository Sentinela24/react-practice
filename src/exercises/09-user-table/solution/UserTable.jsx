import { useMemo, useState } from 'react'

export default function UserTable({ users, pageSize = 5 }) {
  // Only what the user controls is state. Everything else is derived below.
  const [search, setSearch] = useState('')
  const [role, setRole] = useState('All')
  const [direction, setDirection] = useState('ascending')
  const [page, setPage] = useState(1)

  const roles = useMemo(() => [...new Set(users.map((u) => u.role))].sort(), [users])

  // useMemo keeps filtering and sorting from re-running on unrelated renders,
  // such as a page change. It's an optimisation: the result is the same without it.
  const matching = useMemo(() => {
    const query = search.trim().toLowerCase()
    const filtered = users.filter(
      (u) =>
        (role === 'All' || u.role === role) &&
        (u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query)),
    )
    // filter() already returned a new array, so sorting it doesn't touch the prop.
    const sign = direction === 'ascending' ? 1 : -1
    return filtered.sort((a, b) => sign * a.name.localeCompare(b.name))
  }, [users, search, role, direction])

  const total = matching.length
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const start = (page - 1) * pageSize
  const visible = matching.slice(start, start + pageSize)

  // Reset the page in the same event as the filter change, rather than in an
  // effect, so there's never a render showing an out-of-range page.
  const changeSearch = (e) => {
    setSearch(e.target.value)
    setPage(1)
  }
  const changeRole = (e) => {
    setRole(e.target.value)
    setPage(1)
  }

  return (
    <div>
      <label htmlFor="user-search">Search</label>
      <input id="user-search" value={search} onChange={changeSearch} />

      <label htmlFor="user-role">Role</label>
      <select id="user-role" value={role} onChange={changeRole}>
        <option>All</option>
        {roles.map((r) => (
          <option key={r}>{r}</option>
        ))}
      </select>

      <table>
        <thead>
          <tr>
            <th aria-sort={direction}>
              <button
                onClick={() =>
                  setDirection((d) => (d === 'ascending' ? 'descending' : 'ascending'))
                }
              >
                Name
              </button>
            </th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {visible.length === 0 ? (
            <tr>
              <td colSpan={3}>No users found</td>
            </tr>
          ) : (
            visible.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <p>
        {total === 0
          ? 'Showing 0 of 0 users'
          : `Showing ${start + 1}-${start + visible.length} of ${total} users`}
      </p>
      <button onClick={() => setPage((p) => p - 1)} disabled={page === 1}>
        Previous
      </button>
      <span>
        Page {page} of {pageCount}
      </span>
      <button onClick={() => setPage((p) => p + 1)} disabled={page === pageCount}>
        Next
      </button>
    </div>
  )
}
