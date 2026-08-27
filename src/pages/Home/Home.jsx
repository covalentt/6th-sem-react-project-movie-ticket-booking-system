import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../../components/Hero/Hero.jsx'
import TrendingCarousel from '../../components/TrendingCarousel/TrendingCarousel.jsx'
import ComingSoonSection from '../../components/ComingSoonSection/ComingSoonSection.jsx'
import MovieCard from '../../components/MovieCard/MovieCard.jsx'
import SearchBar from '../../components/SearchBar/SearchBar.jsx'
import GenreFilter from '../../components/GenreFilter/GenreFilter.jsx'
import { useTrendingMovies } from '../../hooks/useTrendingMovies.js'

function Home() {
  const location = useLocation()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const { movies, isLoading, error } = useTrendingMovies()

  const trendingMovies = [...movies]
    .sort((leftMovie, rightMovie) => rightMovie.rating - leftMovie.rating)
    .slice(0, 6)

  const comingSoonMovies = [
    {
      title: 'Midnight Reels',
      releaseDate: '12 Sep 2026',
      genre: 'Drama',
      poster: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&q=80',
    },
    {
      title: 'Orbit of Light',
      releaseDate: '24 Sep 2026',
      genre: 'Sci-Fi',
      poster: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80',
    },
    {
      title: 'The Last Encore',
      releaseDate: '03 Oct 2026',
      genre: 'Romance',
      poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&q=80',
    },
    {
      title: 'Haunted Frames',
      releaseDate: '18 Oct 2026',
      genre: 'Horror',
      poster: 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=1200&q=80',
    },
  ]

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGenre = selectedGenre === 'All' || movie.genre === selectedGenre

    return matchesTitle && matchesGenre
  })

  useEffect(() => {
    if (location.pathname !== '/') {
      return undefined
    }

    const targetId = location.hash?.replace('#', '')

    const timerId = window.setTimeout(() => {
      if (targetId) {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }, 0)

    return () => window.clearTimeout(timerId)
  }, [location.hash, location.pathname])

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-slate-700">
        <p className="text-sm uppercase tracking-[0.3em] text-[#C62828]">Loading movies…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-32 text-center text-slate-700">
        <h2 className="text-2xl font-semibold text-slate-900">Couldn't load movies</h2>
        <p className="mt-3 text-sm text-slate-500">
          Check that your TMDB API key is set correctly in your .env file, then reload.
        </p>
      </div>
    )
  }

  return (
    <div className="text-slate-800">
      <Hero movies={movies} />

      <TrendingCarousel movies={trendingMovies} />

      <section id="now-showing" className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="grid gap-3">
            <p className="text-sm uppercase tracking-[0.28em] text-[#C62828]">Now Showing</p>
            <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Browse the latest lineup</h2>
            <p className="max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Search by title or narrow the lineup by genre to quickly find what you want to
              watch next.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 lg:w-auto lg:flex-row lg:items-center">
            <SearchBar
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <GenreFilter
              value={selectedGenre}
              onChange={(event) => setSelectedGenre(event.target.value)}
            />
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between gap-3 text-sm text-slate-500">
          <span>
            Showing <span className="font-semibold text-slate-900">{filteredMovies.length}</span>{' '}
            movies
          </span>
          <span>Real-time filtering powered by React state</span>
        </div>

        {filteredMovies.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="rounded-[1.5rem] border border-white/10 bg-white/5 px-6 py-16 text-center shadow-xl shadow-black/20">
            <h3 className="text-2xl font-semibold text-white">No movies matched your filters</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Try a different title or switch the genre back to All to see the current lineup.
            </p>
          </div>
        )}
      </section>

      <ComingSoonSection movies={comingSoonMovies} />

    </div>
  )
}

export default Home