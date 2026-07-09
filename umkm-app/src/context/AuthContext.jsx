import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const ACCOUNTS = [
  { username: 'admin', password: 'admin123', role: 'admin', name: 'Admin GurihManis' },
  { username: 'user', password: 'user123', role: 'user', name: 'User Biasa' },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('gurihmanis_user')
    if (saved) setUser(JSON.parse(saved))
  }, [])

  const login = (username, password) => {
    const account = ACCOUNTS.find(
      (a) => a.username === username && a.password === password
    )
    if (!account) return false
    const userData = { username: account.username, role: account.role, name: account.name }
    setUser(userData)
    localStorage.setItem('gurihmanis_user', JSON.stringify(userData))
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('gurihmanis_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
