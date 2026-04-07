import { createContext, useContext, useState, useCallback } from 'react'
import PropTypes from 'prop-types'

const NotificationsContext = createContext(null)

const initialNotifications = [
  {
    id: 'n1',
    type: 'success',
    title: 'Revenue milestone reached',
    subtitle: 'Total revenue hit $128K this month',
    timestamp: '2 hours ago',
    read: false,
    link: '/admin/dashboard',
  },
  {
    id: 'n2',
    type: 'alert',
    title: 'Unusual activity detected',
    subtitle: 'TXN-98241 flagged for review',
    timestamp: '4 hours ago',
    read: false,
    link: '/admin/transactions',
  },
  {
    id: 'n3',
    type: 'info',
    title: 'New user spike',
    subtitle: '45,210 active users — 12% increase',
    timestamp: '6 hours ago',
    read: false,
    link: '/admin/users',
  },
  {
    id: 'n4',
    type: 'success',
    title: 'System update complete',
    subtitle: 'Dashboard v2.1 deployed successfully',
    timestamp: '1 day ago',
    read: true,
    link: '/admin/dashboard',
  },
]

export function NotificationsProvider({ children }) {
  const [notifications, setNotifications] = useState(initialNotifications)

  const unreadCount = notifications.filter((n) => !n.read).length

  const markRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    )
  }, [])

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const dismiss = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }, [])

  const addNotification = useCallback((notification) => {
    setNotifications((prev) => [
      { ...notification, id: `n-${Date.now()}`, read: false, timestamp: 'Just now' },
      ...prev,
    ])
  }, [])

  return (
    <NotificationsContext.Provider
      value={{ notifications, unreadCount, markRead, markAllRead, dismiss, addNotification }}
    >
      {children}
    </NotificationsContext.Provider>
  )
}

NotificationsProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext)
  if (!ctx) throw new Error('useNotifications must be inside NotificationsProvider')
  return ctx
}
