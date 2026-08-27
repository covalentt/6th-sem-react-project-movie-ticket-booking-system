import { useEffect, useState } from 'react'
import { fetchTrendingMovies, fetchGenreList } from '../services/tmdb.js'
import { adaptTrendingMovie } from '../utils/adaptMovie.js'

export function useTrendingMovies() {
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isCancelled = false

    async function loadMovies() {
      try {
        setIsLoading(true)
        const [trendingData, genreData] = await Promise.all([
          fetchTrendingMovies(),
          fetchGenreList(),
        ])
        const genreMap = Object.fromEntries(genreData.genres.map((g) => [g.id, g.name]))
        const adapted = trendingData.results.map((movie) => adaptTrendingMovie(movie, genreMap))
        if (!isCancelled) setMovies(adapted)
      } catch (fetchError) {
        if (!isCancelled) setError(fetchError)
      } finally {
        if (!isCancelled) setIsLoading(false)
      }
    }

    loadMovies()
    return () => { isCancelled = true }
  }, [])

  return { movies, isLoading, error }
}   