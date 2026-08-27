import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 text-slate-100 lg:px-8">
      <div className="grid max-w-2xl gap-4 rounded-[1.4rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20">
        <p className="text-sm uppercase tracking-[0.28em] text-amber-300">Not found</p>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          The page you are looking for does not exist.
        </h2>
        <p className="max-w-xl text-slate-300">
          Use the navigation to return to the booking flow.
        </p>
        <Link
          className="inline-flex w-fit min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-orange-400 to-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:brightness-105"
          to="/"
        >
          Back to Home
        </Link>
      </div>
    </section>
  )
}

export default NotFound