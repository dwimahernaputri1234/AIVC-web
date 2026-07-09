import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { label: 'Menu', href: '/#menu' },
  { label: 'Best Sellers', href: '/#best-sellers' },
  { label: 'Paket Hemat', href: '/#paket-hemat' },
  { label: 'Tentang', href: '/#tentang' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleClick = () => setOpen(false)
  const isHome = window.location.pathname === '/'

  return (
    <header className="w-full sticky top-0 z-50 border-b-4 border-black bg-background neubrutalist-shadow">
      <nav className="flex justify-between items-center px-5 md:px-16 py-4 max-w-[1280px] mx-auto">
        <Link
          to="/"
          className="font-headline text-[24px] leading-[1.3] font-extrabold text-on-surface uppercase tracking-tighter no-underline"
        >
          GurihManis
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-on-surface font-bold border-b-2 border-black text-[14px] leading-[1.2] font-bold no-underline"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <Link
                to={user.role === 'admin' ? '/admin' : '/orders'}
                className="hidden sm:block text-on-surface font-bold text-[14px] leading-[1.2] no-underline"
              >
                {user.role === 'admin' ? 'Dashboard' : 'Pesanan Saya'}
              </Link>
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="bg-white text-on-surface border-2 border-black neubrutalist-shadow neubrutalist-hover neubrutalist-active px-4 py-2 rounded-md text-[14px] leading-[1.2] font-bold uppercase cursor-pointer"
              >
                Keluar
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-primary-container text-on-primary-container border-2 border-black neubrutalist-shadow neubrutalist-hover neubrutalist-active px-6 py-2 rounded-md text-[14px] leading-[1.2] font-bold uppercase no-underline cursor-pointer"
            >
              Masuk
            </Link>
          )}
          <button
            className="md:hidden p-2 border-2 border-black rounded-md"
            onClick={() => setOpen(!open)}
          >
            <span className="material-symbols-outlined">
              {open ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t-4 border-black bg-background px-5 pb-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={handleClick}
              className="block text-on-surface font-bold text-[14px] leading-[1.2] no-underline"
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link
                to={user.role === 'admin' ? '/admin' : '/orders'}
                onClick={handleClick}
                className="block text-on-surface font-bold text-[14px] leading-[1.2] no-underline"
              >
                {user.role === 'admin' ? 'Dashboard' : 'Pesanan Saya'}
              </Link>
              <button
                onClick={() => { logout(); navigate('/'); setOpen(false); }}
                className="block text-on-surface font-bold text-[14px] leading-[1.2]"
              >
                Keluar
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={handleClick}
              className="block text-on-surface font-bold text-[14px] leading-[1.2] no-underline"
            >
              Masuk
            </Link>
          )}
        </div>
      )}
    </header>
  )
}
