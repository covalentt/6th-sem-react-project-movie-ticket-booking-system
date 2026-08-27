import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
  const filledStars = Math.round(movie.rating / 2)

  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/80 shadow-xl shadow-black/25 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40">
      <div className="relative aspect-[3/2] overflow-hidden">
        <img
          src={movie.poster}
          alt={movie.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs font-medium text-slate-100 backdrop-blur-sm">
          {movie.genre}
        </span>
      </div>

      <div className="grid gap-4 p-5 text-slate-100">
        <div className="grid gap-2">
          <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-amber-200">{movie.title}</h3>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <span>{movie.duration}</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden="true" />
            <span>{movie.language}</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden="true" />
            <span>{movie.releaseYear}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2" aria-label={`Rating ${movie.rating} out of 10`}>
            <div className="flex text-amber-300" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <span key={index} className={index < filledStars ? 'text-amber-400' : 'text-slate-200'}>
                  ★
                </span>
              ))}
            </div>
            <span className="text-sm font-medium text-slate-200">{movie.rating.toFixed(1)}</span>
          </div>

          <span className="rounded-full bg-red-400/10 px-3 py-1 text-sm font-semibold text-red-300">
            Rs. {movie.price.toFixed(2)}
          </span>
        </div>

        <p className="line-clamp-3 text-sm leading-6 text-slate-300">{movie.description}</p>

        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="text-xs uppercase tracking-[0.24em] text-slate-400">
            {movie.director}
          </span>
          <Link
            to={`/movie/${movie.id}`}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#E53935] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition duration-200 hover:-translate-y-0.5 hover:bg-[#C62828]"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  )
}

export default MovieCard