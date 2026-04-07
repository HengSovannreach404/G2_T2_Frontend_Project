import { useRef, useEffect } from 'react'
import PropTypes from 'prop-types'
import { useNavigate } from 'react-router-dom'
import { Bell, X, Info, AlertTriangle, CheckCircle } from 'lucide-react'
import { useNotifications } from '../context/NotificationsContext'

const typeConfig = {
  success: { border: 'border-l-emerald-400', icon: CheckCircle, iconColor: 'text-emerald-400' },
  alert: { border: 'border-l-rose-400', icon: AlertTriangle, iconColor: 'text-rose-400' },
  info: { border: 'border-l-cyan-400', icon: Info, iconColor: 'text-cyan-400' },
}

function NotificationPanel({ isOpen, onClose }) {
  const navigate = useNavigate()
  const ref = useRef(null)
  const { notifications, unreadCount, markRead, markAllRead, dismiss } = useNotifications()

  useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  if (!isOpen) return null

  return (
    <div
      ref={ref}
      className="animate-fade-in absolute left-full top-0 ml-6 z-[9998] w-80 rounded-xl border border-slate-700 bg-slate-800 shadow-2xl shadow-black/40"
    >
      <div className="flex items-center justify-between border-b border-slate-700 px-4 py-3">
        <h4 className="text-sm font-semibold text-slate-100">Notifications</h4>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="text-xs text-cyan-400 hover:text-cyan-300"
          >
            Mark all as read
          </button>
        )}
      </div>
      <div className="max-h-80 overflow-y-auto">
        {notifications.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-slate-500">No notifications</p>
        ) : (
          notifications.map((n) => {
            const config = typeConfig[n.type] || typeConfig.info
            const Icon = config.icon
            return (
              <div
                key={n.id}
                className={`flex items-start gap-3 border-l-2 px-4 py-3 transition cursor-pointer hover:bg-slate-700/40 ${config.border} ${
                  n.read ? 'bg-transparent' : 'bg-cyan-500/5'
                }`}
                onClick={() => {
                  markRead(n.id)
                  if (n.link) navigate(n.link)
                  onClose()
                }}
              >
                <Icon size={16} className={`mt-0.5 shrink-0 ${config.iconColor}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200">{n.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{n.subtitle}</p>
                  <p className="text-[10px] text-slate-500 mt-1">{n.timestamp}</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); dismiss(n.id) }}
                  className="shrink-0 rounded p-0.5 text-slate-500 hover:bg-slate-700 hover:text-slate-300"
                >
                  <X size={12} />
                </button>
              </div>
            )
          })
        )}
      </div>
      <div className="border-t border-slate-700 px-4 py-2.5">
        <button
          onClick={() => { navigate('/admin/notifications'); onClose() }}
          className="w-full text-center text-xs text-cyan-400 hover:text-cyan-300"
        >
          View all notifications
        </button>
      </div>
    </div>
  )
}

NotificationPanel.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
}

export default NotificationPanel
