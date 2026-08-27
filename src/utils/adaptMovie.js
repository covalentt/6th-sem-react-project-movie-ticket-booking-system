const IMAGE_BASE = 'https://image.tmdb.org/t/p'
const FALLBACK_SHOW_TIMES = ['10:30 AM', '1:45 PM', '5:10 PM', '8:40 PM']

function buildAvailableDates(count = 4) {
  const dates = []
  const today = new Date()
  for (let offset = 0; offset < count; offset += 1) {
    const date = new Date(today)
    date.setDate(today.getDate() + offset)
    dates.push(date.toISOString().split('T')[0])
  }
  return dates
}

function derivePrice(popularity = 10) {
  return Number((10 + (popularity % 8)).toFixed(2))
}

export function adaptTrendingMovie(tmdbMovie, genreMap = {}) {
  return {
    id: tmdbMovie.id,
    title: tmdbMovie.title,
    genre: genreMap[tmdbMovie.genre_ids?.[0]] ?? 'Drama',
    duration: 'N/A',
    language: (tmdbMovie.original_language ?? 'en').toUpperCase(),
    rating: tmdbMovie.vote_average ?? 0,
    releaseYear: tmdbMovie.release_date ? Number(tmdbMovie.release_date.slice(0, 4)) : null,
    price: derivePrice(tmdbMovie.popularity),
    description: tmdbMovie.overview,
    poster: tmdbMovie.poster_path ? `${IMAGE_BASE}/w500${tmdbMovie.poster_path}` : 'https://placehold.co/300x450?text=No+Poster',
    banner: tmdbMovie.backdrop_path ? `${IMAGE_BASE}/original${tmdbMovie.backdrop_path}` : 'https://placehold.co/1200x500?text=No+Banner',
    availableDates: buildAvailableDates(),
    showTimes: FALLBACK_SHOW_TIMES,
  }
}

export function adaptMovieDetails(tmdbMovie) {
  const trailer = tmdbMovie.videos?.results?.find(
    (video) => video.type === 'Trailer' && video.site === 'YouTube'
  )

  return {
    ...adaptTrendingMovie(tmdbMovie),
    genre: tmdbMovie.genres?.[0]?.name ?? 'Drama',
    duration: tmdbMovie.runtime
      ? `${Math.floor(tmdbMovie.runtime / 60)}h ${tmdbMovie.runtime % 60}m`
      : 'N/A',
    director: tmdbMovie.credits?.crew?.find((person) => person.job === 'Director')?.name ?? 'Unknown',
    cast: tmdbMovie.credits?.cast?.slice(0, 4).map((person) => person.name) ?? [],
    trailerKey: trailer?.key ?? null,
  }
}