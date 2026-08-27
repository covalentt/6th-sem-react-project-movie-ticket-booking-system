import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import BookingSummaryCard from '../../components/BookingSummaryCard/BookingSummaryCard.jsx'
import { getBookings, saveBooking } from '../../utils/localStorage.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { reserveSessionSeats } from '../../utils/sessionBookings.js'

function BookingSummary() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const bookingState = location.state
  const movie = bookingState?.movie
  const selectedSeats = bookingState?.selectedSeats ?? []
  const selectedDate = bookingState?.selectedDate
  const selectedTime = bookingState?.selectedTime
  const pricePerTicket = Number(movie?.price ?? 0)
  const totalAmount = bookingState?.totalPrice ?? pricePerTicket * selectedSeats.length
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const [confirmation, setConfirmation] = useState(null)

  const hasBookingInfo = Boolean(movie && selectedDate && selectedTime && selectedSeats.length > 0)

  const handleBack = () => {
    navigate(-1)
  }

  const handleConfirmBooking = () => {
    const normalizedSeats = [...selectedSeats].sort()
    const bookingSignature = buildBookingSignature(user.email, movie.id, selectedDate, selectedTime, normalizedSeats)
    const existingBookings = getBookings()
    const hasDuplicateBooking = existingBookings.some(
      (booking) =>
        buildBookingSignature(
          booking?.userEmail,
          booking?.movieId,
          booking?.date ?? booking?.bookingDate,
          booking?.time ?? booking?.showTime,
          booking?.seats ?? booking?.selectedSeats,
        ) === bookingSignature,
    )

    if (hasDuplicateBooking) {
      setFeedbackMessage('This booking already exists for the same movie, date, time, and seats.')
      setConfirmation(null)
      return
    }

    const newBooking = {
      userEmail: user.email,
      movieId: movie.id,
      movieTitle: movie.title,
      poster: movie.poster,
      date: selectedDate,
      time: selectedTime,
      seats: normalizedSeats,
      totalAmount,
      bookingId: createBookingId(),
      bookedAt: new Date().toISOString(),
    }

    saveBooking(newBooking)
    reserveSessionSeats(movie.id, selectedDate, selectedTime, normalizedSeats, user.email)
    setFeedbackMessage('')
    setConfirmation(newBooking)
  }

  if (!hasBookingInfo) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-10 text-slate-100 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-black/30 sm:p-8">
          <p className="text-sm uppercase tracking-[0.28em] text-amber-300">Booking Summary</p>
          <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Booking information is missing
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            We could not find the selected movie, date, show time, or seats for this booking.
            Please go back to the homepage and start the booking flow again.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
            >
              Back
            </button>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-orange-400 to-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:brightness-105"
              to="/"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </section>
    )
  }

  if (confirmation) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-10 text-slate-100 sm:px-6 lg:px-8 lg:py-16">
        <div className="overflow-hidden rounded-[2rem] border border-emerald-400/30 bg-slate-950/85 shadow-2xl shadow-black/30">
          <div className="border-b border-dashed border-white/15 bg-gradient-to-r from-emerald-400/15 to-cyan-400/10 p-6 sm:p-8">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">Booking confirmed</p>
            <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Your ticket is ready</h1>
            <p className="mt-3 text-sm leading-7 text-slate-300">Your seats have been reserved and your booking has been saved to your account.</p>
          </div>
          <div className="grid gap-5 p-6 sm:grid-cols-[120px_minmax(0,1fr)] sm:p-8">
            <img src={confirmation.poster} alt={`${confirmation.movieTitle} poster`} className="h-40 w-28 rounded-xl object-cover shadow-lg" />
            <div className="grid gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-white">{confirmation.movieTitle}</h2>
                <p className="mt-1 text-sm text-slate-300">{confirmation.date} at {confirmation.time}</p>
              </div>
              <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm sm:grid-cols-2">
                <SummaryLine label="Seats" value={confirmation.seats.join(', ')} />
                <SummaryLine label="Total" value={`Rs. ${Number(confirmation.totalAmount).toFixed(2)}`} />
                <SummaryLine label="Booking ID" value={confirmation.bookingId} />
                <SummaryLine label="Booked for" value={confirmation.userEmail} />
              </div>
              <Link to="/bookings" className="inline-flex min-h-12 w-fit items-center justify-center rounded-full bg-gradient-to-r from-orange-400 to-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:brightness-105">
                View My Bookings
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 text-slate-100 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-black/30 sm:p-8">
          <p className="text-sm uppercase tracking-[0.28em] text-amber-300">Booking Summary</p>
          <h1 className="text-3xl font-semibold text-white sm:text-4xl">
            Review your booking before confirmation
          </h1>
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
            <img src={movie.poster} alt={`${movie.title} poster`} className="h-24 w-16 rounded-lg object-cover" />
            <div>
              <p className="text-lg font-semibold text-white">{movie.title}</p>
              <p className="mt-1 text-sm text-slate-400">{selectedDate} at {selectedTime}</p>
              <p className="mt-1 text-sm text-slate-400">{selectedSeats.join(', ')}</p>
            </div>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Review the booking details on the right, then confirm when you are ready.
          </p>

          {feedbackMessage ? (
            <div className="rounded-[1.5rem] border border-rose-400/30 bg-rose-400/10 p-5 sm:p-6">
              <p className="text-sm font-medium text-rose-200">{feedbackMessage}</p>
            </div>
          ) : null}

          {confirmation ? (
            <div className="rounded-[1.5rem] border border-emerald-400/30 bg-emerald-400/10 p-5 sm:p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-200">Success</p>
              <p className="mt-2 text-sm text-emerald-100">
                Your booking has been saved successfully. Redirecting to My Bookings...
              </p>
            </div>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleConfirmBooking}
              disabled={Boolean(confirmation)}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-orange-400 to-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:brightness-105"
            >
              {confirmation ? 'Booking Confirmed' : 'Confirm Booking'}
            </button>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 sm:p-6">
            <p className="text-sm text-slate-300">
              Selected seats will be saved immediately after confirmation to prevent duplicate
              bookings for the same movie, date, time, and seat combination.
            </p>
          </div>
        </div>

        <BookingSummaryCard
          movie={movie}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          selectedSeats={selectedSeats}
          pricePerTicket={pricePerTicket}
          totalAmount={totalAmount}
        />
      </div>
    </section>
  )
}

function buildBookingSignature(userEmail, movieId, bookingDate, showTime, seats = []) {
  return [userEmail, movieId, bookingDate, showTime, [...seats].sort().join('|')].join('::')
}

function SummaryLine({ label, value }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-1 break-words font-medium text-white">{value}</p>
    </div>
  )
}

function createBookingId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `booking-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export default BookingSummary