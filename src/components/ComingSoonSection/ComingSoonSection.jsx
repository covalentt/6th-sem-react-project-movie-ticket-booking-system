function ComingSoonSection({ movies = [] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid gap-5 rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 sm:p-6">
        <div className="grid gap-2">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Upcoming</p>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">Coming Soon</h2>
          <p className="max-w-2xl text-sm leading-7 text-slate-300">
            Upcoming releases to keep an eye on. These are not bookable yet.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {movies.map((movie) => (
            <article
              key={movie.title}
              className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/80 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30"
            >
              <div className="relative overflow-hidden">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-amber-300/20 bg-slate-950/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-amber-200 backdrop-blur-sm">
                  Coming Soon
                </span>
              </div>

              <div className="grid gap-3 p-4 text-slate-100">
                <div>
                  <h3 className="text-lg font-semibold text-white">{movie.title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{movie.releaseDate}</p>
                </div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{movie.genre}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ComingSoonSection