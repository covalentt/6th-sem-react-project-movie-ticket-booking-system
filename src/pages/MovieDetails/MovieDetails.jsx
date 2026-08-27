import { useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import DateSelector from '../../components/DateSelector/DateSelector.jsx'
import TimeSelector from '../../components/TimeSelector/TimeSelector.jsx'
import { useMovieDetails } from '../../hooks/useMovieDetails.js'
import { useAuth } from '../../context/AuthContext.jsx'

function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()
  const { movie, isLoading, error } = useMovieDetails(id)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')

  if (isLoading) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-32 text-center text-slate-100 lg:px-8">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Loading movie…</p>
      </section>
    )
  }

  if (error || !movie) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-16 text-slate-100 lg:px-8">
        <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-black/25">
          <p className="text-sm uppercase tracking-[0.28em] text-amber-300">Movie details</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Movie Not Found
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            We could not find a movie matching this ID. Please return to the homepage and
            select a valid title from the current lineup.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 text-slate-100 sm:px-6 lg:px-8 lg:py-10">
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-2xl shadow-black/30">
        <div className="relative h-[calc(100vh-6rem)] min-h-[34rem] max-h-[52rem]">
          {movie.trailerKey ? (
            <iframe
              className="pointer-events-none h-full w-full"
              src={`https://www.youtube.com/embed/${movie.trailerKey}?autoplay=1&mute=1&controls=0&loop=1&playlist=${movie.trailerKey}&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1`}
              title={`${movie.title} trailer`}
              allow="autoplay; encrypted-media"
              frameBorder="0"
            />
          ) : (
            <img
              src={movie.banner}
              alt={movie.title}
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-transparent pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-10">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Now Showing</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
              {movie.title}
            </h1>
          </div>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(280px,320px)_minmax(0,1fr)] lg:p-10">
          <div className="space-y-4">
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 shadow-xl shadow-black/20">
              <img
                src={movie.poster}
                alt={`${movie.title} poster`}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="grid gap-3 rounded-[1.25rem] border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-400">Genre</span>
                <span className="font-medium text-white">{movie.genre}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-400">Rating</span>
                <span className="font-medium text-white">{movie.rating.toFixed(1)} / 10</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-400">Duration</span>
                <span className="font-medium text-white">{movie.duration}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-400">Language</span>
                <span className="font-medium text-white">{movie.language}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-400">Release Year</span>
                <span className="font-medium text-white">{movie.releaseYear}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-400">Ticket Price</span>
                <span className="font-medium text-emerald-300">Rs. {movie.price.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="grid gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">
                  {movie.genre}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">
                  {movie.language}
                </span>
              </div>

              <h2 className="text-3xl font-semibold text-white sm:text-4xl">{movie.title}</h2>

              <p className="max-w-4xl text-sm leading-7 text-slate-300 sm:text-base">
                {movie.description}
              </p>
            </div>

            <div className="grid gap-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-5 sm:p-6">
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Director</p>
                  <p className="mt-2 text-sm font-medium text-white">{movie.director}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Cast</p>
                  <ul className="mt-2 space-y-1 text-sm text-slate-200">
                    {movie.cast.map((member) => (
                      <li key={member}>{member}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Available Dates</p>
                  <ul className="mt-2 space-y-1 text-sm text-slate-200">
                    {movie.availableDates.map((date) => (
                      <li key={date}>{date}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Show Times</p>
                  <ul className="mt-2 space-y-1 text-sm text-slate-200">
                    {movie.showTimes.map((time) => (
                      <li key={time}>{time}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-[1.25rem] border border-white/10 bg-slate-950/70 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Description</p>
                <p className="mt-2 text-sm leading-7 text-slate-200 sm:text-base">
                  {movie.description}
                </p>
              </div>

              <div className="grid gap-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-5 sm:p-6">
                <DateSelector
                  availableDates={movie.availableDates}
                  selectedDate={selectedDate}
                  onSelectDate={setSelectedDate}
                />

                <TimeSelector
                  showTimes={movie.showTimes}
                  selectedTime={selectedTime}
                  onSelectTime={setSelectedTime}
                />

                <div className="flex flex-col gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm text-slate-300">
                    <p className="font-medium text-white">Selected schedule</p>
                    <p className="mt-1">
                      {selectedDate && selectedTime
                        ? `${selectedDate} at ${selectedTime}`
                        : 'Choose a date and a show time to continue.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={!selectedDate || !selectedTime}
                    onClick={() => {
                      if (!user) {
                        navigate('/login', { state: { from: location } })
                        return
                      }

                      navigate(`/seats/${movie.id}`, {
                        state: {
                          movie,
                          selectedDate,
                          selectedTime,
                        },
                      })
                    }}
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-orange-400 to-amber-300 px-5 py-3 font-semibold text-slate-950 transition duration-200 hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:brightness-100"
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MovieDetails