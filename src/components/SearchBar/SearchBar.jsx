function SearchBar({ value, onChange, placeholder = 'Search movies by title' }) {
  return (
    <div className="relative w-full max-w-xl">
      <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35" />
          <circle cx="11" cy="11" r="7" />
        </svg>
      </span>

      <label className="sr-only" htmlFor="movie-search">
        Search movies by title
      </label>
      <input
        id="movie-search"
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-full border border-white/10 bg-slate-950/80 py-3 pl-12 pr-4 text-sm text-white shadow-lg shadow-black/10 outline-none transition duration-200 placeholder:text-slate-500 hover:border-white/20 hover:bg-white/5 focus:border-amber-300/50 focus:ring-2 focus:ring-amber-300/20 sm:text-base"
      />
    </div>
  )
}

export default SearchBar