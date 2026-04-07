import { useState, useEffect } from 'react'
import { Pencil, Trash2, UserPlus } from 'lucide-react'
import DataTable from '../../components/DataTable'
import Avatar from '../../components/Avatar'
import StatusBadge from '../../components/StatusBadge'
import { getUsers } from '../../data/storage'
import { cardStyles, theme } from '../../theme'

function UsersPage() {
  const [query, setQuery] = useState('')
  const [users, setUsers] = useState([])

  useEffect(() => {
    setUsers(getUsers())
  }, [])

  const rows = users.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()))

  const columns = [
    {
      key: 'profile',
      header: 'User Profile',
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} />
          <div>
            <p className="font-medium">{row.name}</p>
            <p className={`text-xs ${theme.surface.muted}`}>{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      render: (row) => (
        <span
          className={`rounded-full px-3 py-1 text-xs ${
            row.role === 'Admin'
              ? `${theme.accent.cyanBgSoft} ${theme.accent.teal}`
              : theme.accent.grayPill
          }`}
        >
          {row.role}
        </span>
      ),
    },
    { key: 'joinDate', header: 'Join Date' },
  ]

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Users Management</h2>
        </div>
        <div className="flex items-center gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search users..."
            className={`rounded-lg border ${theme.surface.borderSoft} ${theme.surface.bgSoft} px-3 py-2 text-sm outline-none`}
          />
          <button className={`inline-flex items-center gap-2 rounded-lg ${theme.accent.tealBg} px-4 py-2 text-sm font-medium ${theme.surface.textDark}`}>
            <UserPlus size={16} />
            Add New User
          </button>
        </div>
      </header>

      <div className="grid gap-3 md:grid-cols-3">
        <div className={`${cardStyles} p-4`}>
          <p className={`text-sm ${theme.surface.muted}`}>Total Users</p>
          <p className="mt-1 text-xl font-semibold">{users.length}</p>
        </div>
      </div>

      <DataTable
        title="Users"
        columns={columns}
        data={rows}
      />
    </div>
  )
}

export default UsersPage
