const genreOptions = ['All', 'Action', 'Comedy', 'Drama', 'Horror', 'Romance', 'Sci-Fi', 'Animation']

function GenreFilter({ value, onChange }) {
  return (
    <div className="relative w-full sm:max-w-xs">
      <label className="sr-only" htmlFor="genre-filter">
        Filter movies by genre
      </label>
      <select
        id="genre-filter"
        value={value}
        onChange={onChange}
        className="w-full appearance-none rounded-full border border-white/10 bg-slate-950/80 px-4 py-3 pr-10 text-sm text-white shadow-lg shadow-black/10 outline-none transition duration-200 hover:border-white/20 hover:bg-white/5 focus:border-amber-300/50 focus:ring-2 focus:ring-amber-300/20 sm:text-base"
      >
        {genreOptions.map((genre) => (
          <option key={genre} value={genre} className="bg-slate-950 text-white">
            {genre}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-slate-400">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
        </svg>
      </span>
    </div>
  )
}

export default GenreFilter