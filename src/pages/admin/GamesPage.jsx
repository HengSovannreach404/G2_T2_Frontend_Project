import { useState } from 'react'
import { cardStyles, theme } from '../../theme'
import StatusBadge from '../../components/StatusBadge'

const topGames = [
  { id: 'valorant', name: 'Valorant' },
  { id: 'free-fire', name: 'Free Fire' },
  { id: 'pubg-mobile', name: 'PUBG Mobile' },
  { id: 'mobile-legends', name: 'Mobile Legends' },
]

function GamesPage() {
  const [games] = useState(
    topGames.map((g) => ({
      ...g,
      revenue: `1000`,
      topups: `2500`,
      status: 'Active',
    })),
  )

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Games</h2>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {games.map((game) => (
          <div key={game.id} className={`${cardStyles} p-5 transition hover:border-slate-700`}>
            <div className="mb-4 flex items-center gap-3">
              <div className={`h-10 w-10 rounded-xl ${theme.surface.bgMuted} flex items-center justify-center font-bold text-slate-400`}>
                {game.name[0]}
              </div>
              <div>
                <h3 className="font-medium text-slate-100">{game.name}</h3>
                <StatusBadge status={game.status} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-slate-500">Revenue</p>
                <p className="font-medium text-slate-200">{game.revenue}</p>
              </div>
              <div>
                <p className="text-slate-500">Topups</p>
                <p className="font-medium text-slate-200">{game.topups}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default GamesPage
