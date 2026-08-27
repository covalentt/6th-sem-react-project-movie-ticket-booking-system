import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90 px-4 py-10 text-slate-400 md:px-8 lg:py-14">
      <div className="mx-auto grid max-w-7xl gap-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_repeat(3,minmax(0,0.8fr))]">
          <div className="grid gap-4">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl font-extrabold tracking-[0.08em] text-slate-950">
                <img src={logo} alt="CineHub logo" className="h-11 w-11 rounded-2xl object-contain" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-amber-300">CineHub</p>
                <h2 className="text-xl font-semibold text-white">Premium Movie Booking</h2>
              </div>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-400">
              Book the best seats with a polished cinema experience, live offers, and a smooth
              modern interface.
            </p>
          </div>

          <div className="grid gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Quick Links</p>
            <div className="grid gap-2 text-sm">
              <Link to="/#now-showing" className="transition hover:text-white">Movies</Link>
              <Link to="/about" className="transition hover:text-white">About</Link>
              <Link to="/bookings" className="transition hover:text-white">My Bookings</Link>
              <Link to="/" className="transition hover:text-white">Home</Link>
            </div>
          </div>

          <div className="grid gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Contact</p>
            <div className="grid gap-2 text-sm">
              <p>support@cinehub.com</p>
              <p>+977 9800000000</p>
              <p>Kathmandu, Nepal</p>
            </div>
          </div>

          <div className="grid gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Social</p>
            <div className="flex flex-wrap gap-3">
              <SocialIcon label="Facebook" path="M13 10h3V7h-3V5.5c0-.8.2-1.5 1.5-1.5H16V1h-2c-2.8 0-4 1.7-4 4v2H7v3h3v8h3v-8z" />
              <SocialIcon label="Instagram" path="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 4.5A5.5 5.5 0 1 0 17.5 12 5.51 5.51 0 0 0 12 6.5Zm6-1.2a1.3 1.3 0 1 0 1.3 1.3 1.3 1.3 0 0 0-1.3-1.3Z" />
              <SocialIcon label="X" path="M4 4h4.5l4.2 5.6L16.8 4H21l-6.8 8.7L21 20h-4.5l-4.6-6.1L7.2 20H3l7.2-9.2L4 4z" />
              <SocialIcon label="YouTube" path="M20.6 6.3a2.5 2.5 0 0 0-1.8-1.8C17.1 4 12 4 12 4s-5.1 0-6.8.5a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 3 12a26 26 0 0 0 .4 5.7 2.5 2.5 0 0 0 1.8 1.8c1.7.5 6.8.5 6.8.5s5.1 0 6.8-.5a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 21 12a26 26 0 0 0-.4-5.7ZM10 15V9l5 3-5 3z" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 CineHub. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/" className="transition hover:text-white">Privacy Policy</Link>
            <Link to="/" className="transition hover:text-white">Terms &amp; Conditions</Link>
          </div>
        </div>
        <p className="text-xs text-slate-500">Photos via Unsplash</p>
      </div>
    </footer>
  )
}

function SocialIcon({ label, path }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d={path} />
      </svg>
    </button>
  )
}

export default Footer