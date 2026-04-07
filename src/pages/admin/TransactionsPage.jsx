import { useState, useEffect } from 'react'
import { CircleDollarSign, Ellipsis } from 'lucide-react'
import DataTable from '../../components/DataTable'
import Avatar from '../../components/Avatar'
import StatusBadge from '../../components/StatusBadge'
import { getTransactions } from '../../data/storage'
import { cardStyles, theme } from '../../theme'

function TransactionsPage() {
  const [transactions, setTransactions] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    setTransactions(getTransactions())
  }, [])

  const rows = transactions.filter((t) => t.id.toLowerCase().includes(query.toLowerCase()) || t.user.toLowerCase().includes(query.toLowerCase()))

  const columns = [
    {
      key: 'id',
      header: 'Transaction ID',
      render: (row) => <a className={`font-medium ${theme.accent.cyan}`}>{row.id}</a>,
    },
    {
      key: 'user',
      header: 'User',
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.user} size="sm" />
          <div>
            <p>{row.user}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'game',
      header: 'Game',
      render: (row) => (
        <div className="flex items-center gap-2">
          <span>{row.game}</span>
        </div>
      ),
    },
    { key: 'amount', header: 'Amount' },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    {
      key: 'dateTime',
      header: 'Date & Time',
      render: (row) => (
        <div>
          <p>{row.date}</p>
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: () => (
        <button className={`rounded p-1 ${theme.surface.body} ${theme.surface.hoverBgMuted}`}>
          <Ellipsis size={16} />
        </button>
      ),
    },
  ]

  return (
    <div className="space-y-5 pb-20">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Transaction History</h2>
        </div>
      </header>

      <section className={`${cardStyles} p-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search transactions..."
              className={`rounded-lg border ${theme.surface.borderSoft} ${theme.surface.bgSoft} px-3 py-2 text-sm outline-none`}
            />
          </div>
          <div className={`inline-flex items-center gap-2 rounded-full ${theme.accent.greenBg} px-3 py-1 text-sm ${theme.accent.green}`}>
            <CircleDollarSign size={16} />
            Total Revenue: $24,500.00
          </div>
        </div>
      </section>

      <DataTable
        title="Transactions"
        columns={columns}
        data={rows}
      />
    </div>
  )
}

export default TransactionsPage
