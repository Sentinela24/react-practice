import { useMemo, useState } from 'react'

export default function UserTable({ users, pageSize = 5 }) {
  // Your code here

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </div>
  )
}
