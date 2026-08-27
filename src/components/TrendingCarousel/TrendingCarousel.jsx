import { Link } from 'react-router-dom'
import { useRef } from 'react'

function TrendingCarousel({ movies = [] }) {
  const containerRef = useRef(null)

  const scrollCarousel = (direction) => {
    const container = containerRef.current
    if (!container) return

    const scrollAmount = Math.round(container.clientWidth * 0.8)
    container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' })
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid gap-5 rounded-[2rem] border border-white/10 bg-slate-950/80 p-5 shadow-2xl shadow-black/25 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="grid gap-2">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Trending</p>
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Trending Movies</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel('left')}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              aria-label="Scroll trending movies left"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('right')}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              aria-label="Scroll trending movies right"
            >
              ›
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          className="flex gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none]"
        >
          {movies.map((movie) => (
            <Link
              key={movie.id}
              to={`/movie/${movie.id}`}
              className="group min-w-[220px] max-w-[220px] flex-shrink-0 overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-white/20 hover:bg-white/10"
            >
              <div className="relative overflow-hidden">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
              </div>

              <div className="grid gap-2 p-4">
                <h3 className="text-lg font-semibold text-white">{movie.title}</h3>
                <div className="flex items-center justify-between gap-3 text-sm text-slate-300">
                  <span>{movie.genre}</span>
                  <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-2 py-0.5 text-amber-200">
                    ★ {movie.rating.toFixed(1)}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrendingCarousel