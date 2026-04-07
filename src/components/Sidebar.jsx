import { BarChart3, CreditCard, Users, Gamepad2, Bell } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { theme } from '../theme'
import { useNotifications } from '../context/NotificationsContext'
import NotificationPanel from './NotificationPanel'

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: BarChart3 },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/transactions', label: 'Transactions', icon: CreditCard },
  { to: '/admin/games', label: 'Games', icon: Gamepad2 },
]

function Sidebar() {
  const { unreadCount } = useNotifications()
  const [notifOpen, setNotifOpen] = useState(false)

  return (
    <aside className={`hidden w-64 border-r ${theme.surface.border} ${theme.surface.card} p-5 md:block`}>
      <h1 className={`mb-8 text-xl font-semibold ${theme.accent.cyan}`}>GamePay Admin</h1>
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                  isActive
                    ? `${theme.accent.cyanBg} ${theme.accent.cyan}`
                    : `${theme.surface.body} ${theme.surface.hoverBgMuted} ${theme.surface.hoverText}`
                }`
              }
            >
              <Icon size={16} />
              {item.label}
            </NavLink>
          )
        })}
      </nav>

      {/* Bottom notifications */}
      <div className="mt-auto pt-8 relative">
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${theme.surface.body} ${theme.surface.hoverBgMuted} ${theme.surface.hoverText}`}
        >
          <Bell size={16} />
          Notifications
          {unreadCount > 0 && (
            <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
              {unreadCount}
            </span>
          )}
        </button>
        <NotificationPanel isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
      </div>
    </aside>
  )
}

export default Sidebar
