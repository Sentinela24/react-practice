import { useMemo, useState } from 'react'

export default function UserTable({ users, pageSize = 5 }) {
  // Your code here
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('')
  const [ascSort, setAscSort] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)

  const query = searchTerm.trim().toLowerCase()
  const roles = useMemo(() => {
    return [...new Set(users.map((user) => user.role))].sort((a, b) => a.localeCompare(b))
  }, [users])

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query)
      const matchesRole = selectedRole === '' || user.role === selectedRole
      return matchesSearch && matchesRole
    })
  }, [users, query, selectedRole])

  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) => {
      if (ascSort) {
        return a.name.localeCompare(b.name)
      } else {
        return b.name.localeCompare(a.name)
      }
    })
  }, [filteredUsers, ascSort])

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize
    return sortedUsers.slice(startIndex, startIndex + pageSize)
  }, [currentPage, pageSize, sortedUsers])

  const totalPages = Math.max(1, Math.ceil(sortedUsers.length / pageSize))

  return (
    <div>
      <label htmlFor="search">Search</label>
      <input
        id="search"
        placeholder="Search by name/email"
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value)
          setCurrentPage(1)
        }}
      />

      <label htmlFor="role">Role</label>
      <select
        id="role"
        value={selectedRole}
        onChange={(e) => {
          setSelectedRole(e.target.value)
          setCurrentPage(1)
        }}
      >
        <option key="All" value="">
          All
        </option>
        {roles.map((role) => (
          <option key={role} value={role}>
            {role}
          </option>
        ))}
      </select>

      <table>
        <thead>
          <tr>
            <th aria-sort={ascSort ? 'ascending' : 'descending'}>
              <button onClick={() => setAscSort(!ascSort)}>Name</button>
            </th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {paginatedUsers.length > 0 ? (
            paginatedUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No users found</td>
            </tr>
          )}
        </tbody>
      </table>
      <div>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
        >
          Previous
        </button>
        {`Page ${currentPage} of ${totalPages}`}
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
        >
          Next
        </button>
      </div>
      <div>
        <span>
          {paginatedUsers.length > 0
            ? `Showing ${(currentPage - 1) * pageSize + 1}-${Math.min(currentPage * pageSize, sortedUsers.length)} of ${sortedUsers.length} users`
            : 'Showing 0 of 0 users'}
        </span>
      </div>
    </div>
  )
}
