import { useEffect, useState } from 'react'
import { fetchMovieDetails } from '../services/tmdb.js'
import { adaptMovieDetails } from '../utils/adaptMovie.js'

export function useMovieDetails(movieId) {
  const [movie, setMovie] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!movieId) return undefined
    let isCancelled = false

    async function loadMovie() {
      try {
        setIsLoading(true)
        const data = await fetchMovieDetails(movieId)
        if (!isCancelled) setMovie(adaptMovieDetails(data))
      } catch (fetchError) {
        if (!isCancelled) setError(fetchError)
      } finally {
        if (!isCancelled) setIsLoading(false)
      }
    }

    loadMovie()
    return () => { isCancelled = true }
  }, [movieId])

  return { movie, isLoading, error }
}