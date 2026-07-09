import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!username || !password) {
      setError('Isi semua field')
      return
    }
    const ok = login(username, password)
    if (!ok) {
      setError('Username atau password salah')
      return
    }
    const role = username === 'admin' ? 'admin' : 'user'
    navigate(role === 'admin' ? '/admin' : '/orders')
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-5">
      <div className="w-full max-w-md bg-white border-4 border-black rounded-md neubrutalist-shadow p-8 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-[32px] leading-[1.1] font-extrabold">Masuk</h1>
          <p className="text-[16px] leading-[1.6] font-medium text-on-surface-variant">
            Masuk sebagai Admin atau User
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[14px] leading-[1.2] font-bold">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border-2 border-black rounded-md p-3 bg-background text-[16px] leading-[1.6] font-medium focus:bg-primary-container focus:outline-none neubrutalist-shadow-sm"
              placeholder="admin / user"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[14px] leading-[1.2] font-bold">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-2 border-black rounded-md p-3 bg-background text-[16px] leading-[1.6] font-medium focus:bg-primary-container focus:outline-none neubrutalist-shadow-sm"
              placeholder="••••••"
            />
          </div>

          {error && (
            <p className="text-[14px] leading-[1.2] font-bold text-error bg-error-container border-2 border-black rounded-md p-3">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-primary text-white border-2 border-black neubrutalist-shadow neubrutalist-hover neubrutalist-active py-3 rounded-md text-[16px] leading-[1.6] font-bold uppercase cursor-pointer"
          >
            Masuk
          </button>
        </form>

        <div className="bg-surface-container border-2 border-black rounded-md p-4 text-[14px] leading-[1.2] font-medium space-y-1">
          <p className="font-bold">Demo Akun:</p>
          <p>Admin: <span className="font-bold">admin</span> / <span className="font-bold">admin123</span></p>
          <p>User: <span className="font-bold">user</span> / <span className="font-bold">user123</span></p>
        </div>
      </div>
    </div>
  )
}
