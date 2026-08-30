import { useMemo, useState } from 'react'

// PERF ISSUE (tree-shaking demo):
// This imports the ENTIRE lodash library for two functions
// (debounce + filter). Bundlers can't reliably tree-shake this
// default-import style, so the whole library rides along.
import _ from 'lodash'

const ROLES = ['admin', 'editor', 'member', 'viewer']

const USERS = Array.from({ length: 500 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  role: ROLES[i % ROLES.length],
  email: `user${i + 1}@example.com`,
}))

export default function Admin() {
  const [query, setQuery] = useState('')

  const debouncedSetQuery = useMemo(() => _.debounce((value) => setQuery(value), 300), [])

  const filtered = useMemo(
    () => _.filter(USERS, (u) => _.includes(u.name.toLowerCase(), query.toLowerCase())),
    [query],
  )

  return (
    <div className="page">
      <h1>Admin</h1>
      <p className="lede">
        User search uses lodash for debounce + filter — but imports the whole library to get
        them.
      </p>

      <input
        className="search"
        placeholder="Search users..."
        onChange={(e) => debouncedSetQuery(e.target.value)}
      />

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {filtered.slice(0, 20).map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>
                <span className={`badge badge-${u.role}`}>{u.role}</span>
              </td>
              <td>{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="lede">Showing {Math.min(20, filtered.length)} of {filtered.length} users.</p>
    </div>
  )
}
