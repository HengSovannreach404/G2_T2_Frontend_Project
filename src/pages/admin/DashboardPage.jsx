import { useState, useEffect } from 'react'
import { DollarSign, Gamepad2, Target, Users } from 'lucide-react'
import StatCard from '../../components/StatCard'
import StatusBadge from '../../components/StatusBadge'
import Avatar from '../../components/Avatar'
import { cardStyles, theme } from '../../theme'
import { getStats, getTransactions, getUsers } from '../../data/storage'

const statIcons = {
  rev: DollarSign,
  users: Users,
  topups: Gamepad2,
  conv: Target,
}

const statColors = {
  rev: 'text-teal-400 bg-teal-400/10',
  users: 'text-indigo-400 bg-indigo-400/10',
  topups: 'text-rose-400 bg-rose-400/10',
  conv: 'text-amber-400 bg-amber-400/10',
}

function DashboardPage() {
  const [stats, setStats] = useState([])
  const [transactions, setTransactions] = useState([])
  const [users, setUsers] = useState([])

  useEffect(() => {
    setStats(getStats())
    setTransactions(getTransactions())
    setUsers(getUsers().slice(0, 5))
  }, [])

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <p className={`text-sm ${theme.surface.muted}`}>Overview of your platform</p>
      </header>

      {/* ====== STAT CARDS ====== */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = statIcons[stat.id] || DollarSign
          return (
            <StatCard
              key={stat.id}
              title={stat.title}
              value={stat.value}
              delta="+5%"
              note="vs last month"
              icon={<Icon size={16} />}
              iconColor={statColors[stat.id] || 'text-slate-400 bg-slate-400/10'}
            />
          )
        })}
      </div>

      {/* ====== TRANSACTIONS TABLE ====== */}
      <section className={`${cardStyles} overflow-hidden`}>
        <div className={`border-b ${theme.surface.border} px-5 py-4`}>
          <h3 className="text-lg font-semibold">Recent Transactions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className={`${theme.surface.bgSubtle} ${theme.surface.muted}`}>
              <tr>
                <th className="px-5 py-3 font-medium">Transaction ID</th>
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Game</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id} className={`border-t ${theme.surface.rowDivider} hover:bg-slate-800/30 transition`}>
                  <td className="px-5 py-4 font-medium text-cyan-400">{txn.id}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={txn.user} size="sm" />
                      <span>{txn.user}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">{txn.game}</td>
                  <td className="px-5 py-4">{txn.amount}</td>
                  <td className="px-5 py-4"><StatusBadge status={txn.status} /></td>
                  <td className="px-5 py-4">{txn.date}</td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-5 py-8 text-center text-slate-500">No transactions found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ====== TOP USERS ====== */}
      <section className={`${cardStyles} overflow-hidden`}>
        <div className={`border-b ${theme.surface.border} px-5 py-4`}>
          <h3 className="text-lg font-semibold">Top Users</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className={`${theme.surface.bgSubtle} ${theme.surface.muted}`}>
              <tr>
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Join Date</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className={`border-t ${theme.surface.rowDivider} hover:bg-slate-800/30 transition`}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} size="sm" />
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs ${user.role === 'Admin' ? 'bg-teal-500/15 text-teal-300' : 'bg-slate-700 text-slate-300'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-5 py-4">{user.joinDate}</td>
                  <td className="px-5 py-4"><StatusBadge status={user.status} variant="dot" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  )
}

export default DashboardPage
