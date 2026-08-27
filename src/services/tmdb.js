const API_BASE = 'https://api.themoviedb.org/3'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY   // ✅ reads the variable named VITE_TMDB_API_KEY from .env

async function tmdbFetch(path, params = {}) {
  const url = new URL(`${API_BASE}${path}`)
  url.searchParams.set('api_key', API_KEY)
  url.searchParams.set('language', 'en-US')
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value))

  const response = await fetch(url.toString())
  if (!response.ok) {
    throw new Error(`TMDB request failed: ${response.status}`)
  }
  return response.json()
}

export function fetchTrendingMovies(timeWindow = 'week') {
  return tmdbFetch(`/trending/movie/${timeWindow}`)
}

export function fetchMovieDetails(tmdbId) {
  return tmdbFetch(`/movie/${tmdbId}`, { append_to_response: 'credits,videos' })
}

export function fetchMovieVideos(tmdbId) {
  return tmdbFetch(`/movie/${tmdbId}/videos`)
}

export function fetchGenreList() {
  return tmdbFetch('/genre/movie/list')
}