import { Link, NavLink, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { FiLogOut } from 'react-icons/fi'
import logo from '../../assets/logo.png'
import { useAuth } from '../../context/AuthContext.jsx'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { user, logout } = useAuth()

  const navLinkClass = ({ isActive }, isSectionActive = false) =>
    [
      'rounded-full border px-4 py-2 text-sm font-medium transition duration-300 ease-out',
      'hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/5 focus-visible:-translate-y-0.5',
      'focus-visible:border-white/20 focus-visible:bg-white/5 focus-visible:outline-none',
      isActive || isSectionActive
        ? 'border-amber-300/30 bg-gradient-to-r from-orange-400/20 to-amber-300/20 text-white shadow-lg shadow-orange-500/10'
        : 'border-transparent text-slate-200',
    ].join(' ')

  const isHome = location.pathname === '/' && !location.hash
  const isMovies = location.pathname === '/' && location.hash === '#now-showing'
  const isAbout = location.pathname === '/about'
  const linkAction = () => setMenuOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/55 shadow-lg shadow-black/10 backdrop-blur-2xl">
      <div className="w-full px-4 py-3 sm:px-6 lg:px-10">
        <div className="flex w-full items-center justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-slate-900/45 px-4 py-3 shadow-lg shadow-black/20 backdrop-blur-xl sm:px-5">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl  font-extrabold tracking-[0.08em] text-slate-950 shadow-lg ">
            
<img src={logo} alt="CineHub logo" className="h-11 w-11 rounded-2xl object-contain" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-amber-300">CineHub</p>
              <h1 className="text-base font-semibold text-white sm:text-lg">Movie Ticket Booking</h1>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Main navigation">
            <Link to="/" className={navLinkClass({}, isHome)} onClick={linkAction}>
              Home
            </Link>
            <Link to="/#now-showing" className={navLinkClass({}, isMovies)} onClick={linkAction}>
              Movies
            </Link>
            {user ? <NavLink to="/bookings" className={navLinkClass}>My Bookings</NavLink> : null}
            <Link to="/about" className={navLinkClass({}, isAbout)} onClick={linkAction}>
              About
            </Link>
            {!user ? <NavLink to="/login" className={navLinkClass}>Login</NavLink> : null}
            {!user ? <NavLink to="/signup" className="rounded-full bg-[#E53935] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#C62828]">Sign Up</NavLink> : null}
            {user ? <UserActions user={user} logout={logout} onAction={linkAction} /> : null}
          </nav>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-white/20 hover:bg-white/10 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span className="sr-only">Toggle navigation menu</span>
            <span className="text-xl leading-none">{menuOpen ? '×' : '≡'}</span>
          </button>
        </div>

        <div
          className={[
            'md:hidden overflow-hidden transition-all duration-300 ease-out',
            menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
          ].join(' ')}
        >
          <nav className="mt-3 grid gap-2 rounded-[1.5rem] border border-white/10 bg-slate-950 p-3 shadow-2xl shadow-black/30" aria-label="Mobile navigation">
            <Link to="/" className={navLinkClass({}, isHome)} onClick={linkAction}>
              Home
            </Link>
            <Link to="/#now-showing" className={navLinkClass({}, isMovies)} onClick={linkAction}>
              Movies
            </Link>
            {user ? <NavLink to="/bookings" className={navLinkClass}>My Bookings</NavLink> : null}
            <Link to="/about" className={navLinkClass({}, isAbout)} onClick={linkAction}>
              About
            </Link>
            {!user ? <NavLink to="/login" className={navLinkClass}>Login</NavLink> : null}
            {!user ? <NavLink to="/signup" className="rounded-full bg-[#E53935] px-4 py-2 text-sm font-semibold text-white">Sign Up</NavLink> : null}
            {user ? <UserActions user={user} logout={logout} onAction={linkAction} /> : null}
          </nav>
        </div>
      </div>
    </header>
  )
}

function UserActions({ user, logout, onAction }) {
  return (
    <div className="flex items-center gap-2 border-t border-white/10 pt-2 md:border-0 md:pt-0">
      <span className="max-w-28 truncate px-2 text-sm font-medium text-slate-200">Hi, {user.name}</span>
      <button type="button" onClick={() => { logout(); onAction() }} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:border-rose-300/30 hover:bg-rose-400/10 hover:text-rose-200">
        <FiLogOut aria-hidden="true" />
        Logout
      </button>
    </div>
  )
}

export default Navbar