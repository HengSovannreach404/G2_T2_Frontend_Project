import { useNotifications } from '../../context/NotificationsContext'
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react'
import { theme, cardStyles } from '../../theme'

const typeConfig = {
  success: { icon: CheckCircle, color: 'text-emerald-400', border: 'border-l-emerald-400' },
  alert: { icon: AlertTriangle, color: 'text-rose-400', border: 'border-l-rose-400' },
  info: { icon: Info, color: 'text-cyan-400', border: 'border-l-cyan-400' },
}

function NotificationsPage() {
  const { notifications, markRead, markAllRead, dismiss } = useNotifications()

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Notifications</h2>
          <p className={`mt-1 text-sm ${theme.surface.muted}`}>All system notifications and alerts.</p>
        </div>
        <button
          onClick={markAllRead}
          className="text-sm text-cyan-400 hover:text-cyan-300"
        >
          Mark all as read
        </button>
      </header>

      <div className="space-y-2">
        {notifications.length === 0 ? (
          <div className={`${cardStyles} p-8 text-center`}>
            <p className="text-slate-500">No notifications</p>
          </div>
        ) : (
          notifications.map((n) => {
            const config = typeConfig[n.type] || typeConfig.info
            const Icon = config.icon
            return (
              <div
                key={n.id}
                onClick={() => markRead(n.id)}
                className={`${cardStyles} flex cursor-pointer items-start gap-4 border-l-2 p-4 transition hover:bg-slate-800/50 ${config.border} ${
                  n.read ? '' : 'bg-cyan-500/5'
                }`}
              >
                <Icon size={18} className={`mt-0.5 shrink-0 ${config.color}`} />
                <div className="flex-1">
                  <p className="font-medium text-slate-200">{n.title}</p>
                  <p className="mt-0.5 text-sm text-slate-400">{n.subtitle}</p>
                  <p className="mt-1 text-xs text-slate-500">{n.timestamp}</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); dismiss(n.id) }}
                  className="shrink-0 rounded p-1 text-slate-500 hover:bg-slate-700 hover:text-slate-300"
                >
                  <X size={14} />
                </button>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default NotificationsPage
