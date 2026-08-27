import { Link, useLocation } from 'react-router-dom'
import { getBookings } from '../../utils/localStorage.js'
import { useAuth } from '../../context/AuthContext.jsx'

function MyBookings() {
  const location = useLocation()
  const { user } = useAuth()
  const bookings = getBookings()
    .filter((booking) => booking?.userEmail === user.email)
    .slice()
    .reverse()
  const confirmation = location.state?.confirmation

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 text-slate-100 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-6">
        <div className="grid max-w-2xl gap-4 rounded-[1.4rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20">
          <p className="text-sm uppercase tracking-[0.28em] text-amber-300">My bookings</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Your saved bookings
          </h2>
          <p className="max-w-xl text-slate-300">
            Keep this route ready for upcoming booking history, ticket status, and quick
            rebooking actions.
          </p>

          {confirmation ? (
            <div className="rounded-[1.25rem] border border-emerald-400/30 bg-emerald-400/10 p-4 text-emerald-100">
              Booking confirmed for {confirmation.movieTitle}. Your ticket details have been saved.
            </div>
          ) : null}

          <Link
            to="/"
            className="inline-flex w-fit min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
          >
            Back to Home
          </Link>
        </div>

        <div className="grid gap-4">
          {bookings.length > 0 ? (
            bookings.map((booking) => (
              <article
                key={booking.bookingId ?? booking.id}
                className="rounded-[1.5rem] border border-white/10 bg-slate-950/80 p-5 shadow-xl shadow-black/20 sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-amber-300">
                      {booking.movieTitle}
                    </p>
                    <p className="mt-2 text-sm text-slate-300">
                      {booking.date ?? booking.bookingDate} at {booking.time ?? booking.showTime}
                    </p>
                  </div>
                  <div className="text-sm text-slate-300">
                    <p className="font-medium text-white">
                      Rs. {Number(booking.totalAmount).toFixed(2)}
                    </p>
                    <p>{(booking.seats ?? booking.selectedSeats ?? []).length} tickets</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {(booking.seats ?? booking.selectedSeats ?? []).map((seat) => (
                    <span
                      key={seat}
                      className="rounded-full border border-sky-400/30 bg-sky-400/15 px-3 py-1 text-sm font-medium text-sky-200"
                    >
                      {seat}
                    </span>
                  ))}
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-8 text-slate-300">
              No bookings yet. Confirm a booking to see it here.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default MyBookings