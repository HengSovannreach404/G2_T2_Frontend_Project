const STORAGE_KEYS = {
  users: 'gamepay:users',
  transactions: 'gamepay:transactions',
  dashboardStats: 'gamepay:dashboardStats',
}

const initialUsers = []

const initialTransactions = []

const initialStats = [
  { id: 'rev', title: 'Total Revenue', value: '$24,500' },
  { id: 'users', title: 'Active Users', value: '1,250' },
  { id: 'topups', title: 'Total Top-ups', value: '8,400' },
  { id: 'conv', title: 'Conversion Rate', value: '4.2%' },
]

function getFromStorage(key, fallback) {
  if (typeof window === 'undefined' || !window.localStorage) return fallback
  const existing = window.localStorage.getItem(key)
  if (existing) {
    try {
      return JSON.parse(existing)
    } catch {
      return fallback
    }
  }
  // Initialize if empty
  window.localStorage.setItem(key, JSON.stringify(fallback))
  return fallback
}

export function seedLocalStorage() {
  getFromStorage(STORAGE_KEYS.users, initialUsers)
  getFromStorage(STORAGE_KEYS.transactions, initialTransactions)
  getFromStorage(STORAGE_KEYS.dashboardStats, initialStats)
}

export function getUsers() {
  const users = getFromStorage(STORAGE_KEYS.users, initialUsers);
  return users.filter(u => u.name !== '' && u.name !== '' && u.email !== '' && u.email !== '');
}

export function getTransactions() {
  const txns = getFromStorage(STORAGE_KEYS.transactions, initialTransactions);
  return txns.filter(t => t.user !== '' && t.user !== '');
}

export function getStats() {
  return getFromStorage(STORAGE_KEYS.dashboardStats, initialStats)
}

export function setUsers(users) {
  if (window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users))
    window.dispatchEvent(new Event('gamepay:usersUpdated'))
  }
}

export function setTransactions(transactions) {
  if (window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(transactions))
    window.dispatchEvent(new Event('gamepay:transactionsUpdated'))
  }
}
