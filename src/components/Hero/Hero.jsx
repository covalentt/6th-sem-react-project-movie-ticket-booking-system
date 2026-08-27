import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchMovieVideos } from '../../services/tmdb.js'
import logo from '../../assets/logo.png'

function Hero({ movies = [] }) {
  const featuredMovies = useMemo(() => movies.slice(0, 5), [movies])
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const [trailerKey, setTrailerKey] = useState(null)
  const [trailerMovieId, setTrailerMovieId] = useState(null)

  const activeMovie = featuredMovies[activeIndex] ?? featuredMovies[0]

  useEffect(() => {
    if (featuredMovies.length <= 1 || isHovering) {
      return undefined
    }

    const timerId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % featuredMovies.length)
    }, 5000)

    return () => window.clearInterval(timerId)
  }, [featuredMovies.length, isHovering])

  useEffect(() => {
    if (!isHovering || !activeMovie) {
      return undefined
    }

    let isCancelled = false

    async function loadTrailer() {
      try {
        const data = await fetchMovieVideos(activeMovie.id)
        const trailer = data.results?.find((video) => video.type === 'Trailer' && video.site === 'YouTube')
        if (!isCancelled && trailer) {
          setTrailerKey(trailer.key)
          setTrailerMovieId(activeMovie.id)
        }
      } catch {
        // banner image stays visible if this fails
      }
    }

    loadTrailer()
    return () => { isCancelled = true }
  }, [isHovering, activeMovie])

  if (!activeMovie) {
    return null
  }

  return (
    <section className="relative isolate min-h-[calc(100vh-5rem)] overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 -z-30 bg-[radial-gradient(circle_at_top,rgba(255,122,89,0.18),transparent_35%),linear-gradient(180deg,rgba(2,6,23,0.35),rgba(2,6,23,0.85))]" />

      <div className="relative w-full">
        <div
          className="relative min-h-[calc(100vh-5rem)] overflow-hidden border-y border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {featuredMovies.map((movie, index) => (
            <article
              key={movie.id}
              className={[
                'absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out',
                index === activeIndex ? 'opacity-100 scale-100' : 'pointer-events-none opacity-0 scale-[1.02]',
              ].join(' ')}
              style={{ backgroundImage: `url(${movie.banner})` }}
              aria-hidden={index !== activeIndex}
            >
              <div className="absolute inset-0 overflow-hidden">
                  {trailerMovieId === movie.id && trailerKey ? <iframe
                    className="absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerKey}&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1`}
                    title={`${movie.title} trailer`}
                    allow="autoplay; encrypted-media"
                    frameBorder="0"
                  /> : null}
                </div>

              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

              <div className="relative flex h-full min-h-[calc(100vh-5rem)] items-end">
                <div className="grid max-w-3xl gap-6 p-6 sm:p-10 lg:p-14 animate-[fade-in_800ms_ease-out]">
                  <div className="flex items-center gap-3">
                    <img src={logo} alt="CineHub logo" className="h-11 w-11 rounded-2xl object-contain" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-red-200/90">
                        CineHub Featured
                      </p>
                      <h1 className="text-xl font-semibold text-white sm:text-2xl">CineHub</h1>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white">
                        {movie.genre}
                      </span>
                      <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-xs font-medium text-amber-200">
                        ★ {movie.rating.toFixed(1)}
                      </span>
                    </div>
                   <h2 className="max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-6xl">
  {movie.title}
</h2>
<p className="line-clamp-2 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg lg:text-xl">
  {movie.description}
</p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to={`/movie/${movie.id}`}
                      className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#E53935] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/30 transition duration-200 hover:-translate-y-0.5 hover:bg-[#C62828] sm:text-base"
                    >
                      Book Now
                    </Link>
                    <Link
                      to="/#now-showing"
                      className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/20 sm:text-base"
                    >
                      Browse Movies
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}

          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/20 bg-slate-950/70 px-3 py-2 shadow-lg shadow-black/30 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setActiveIndex((currentIndex) => (currentIndex - 1 + featuredMovies.length) % featuredMovies.length)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
              aria-label="Previous featured movie"
            >
              <span aria-hidden="true">‹</span>
            </button>

            <div className="flex items-center gap-2">
              {featuredMovies.map((movie, index) => (
                <button
                  key={movie.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={[
                    'h-2.5 rounded-full transition-all duration-300',
                    index === activeIndex ? 'w-8 bg-amber-300' : 'w-2.5 bg-white/30 hover:bg-white/50',
                  ].join(' ')}
                  aria-label={`Show featured movie ${index + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex((currentIndex) => (currentIndex + 1) % featuredMovies.length)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
              aria-label="Next featured movie"
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero