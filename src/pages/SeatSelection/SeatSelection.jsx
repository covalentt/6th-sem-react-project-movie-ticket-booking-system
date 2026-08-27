import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import BookingSummaryCard from '../../components/BookingSummaryCard/BookingSummaryCard.jsx'
import SeatGrid from '../../components/SeatGrid/SeatGrid.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { getSessionSeatBookings } from '../../utils/sessionBookings.js'

function SeatSelection() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const movieState = location.state?.movie
  const selectedDate = location.state?.selectedDate
  const selectedTime = location.state?.selectedTime
  const movie = movieState ?? { id: Number(id), title: `Movie #${id}`, price: 0 }
  const [seatBookings] = useState(() => (
    selectedDate && selectedTime
      ? getSessionSeatBookings(movie.id, selectedDate, selectedTime)
      : []
  ))
  const [selectedSeats, setSelectedSeats] = useState([])
  const pricePerTicket = Number(movie.price ?? 0)
  const totalPrice = pricePerTicket * selectedSeats.length
  const seatStatuses = Object.fromEntries(
    seatBookings.map(({ seat, userEmail }) => [
      seat,
      userEmail === user.email ? 'booked-mine' : 'booked-other',
    ]),
  )

  const handleSeatToggle = (seatId) => {
    if (seatStatuses[seatId]) {
      return
    }

    setSelectedSeats((currentSeats) =>
      currentSeats.includes(seatId)
        ? currentSeats.filter((seat) => seat !== seatId)
        : [...currentSeats, seatId],
    )
  }

  const handleContinue = () => {
    navigate('/summary', {
      state: {
        movie,
        selectedDate,
        selectedTime,
        selectedSeats,
        totalPrice,
      },
    })
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 text-slate-100 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-5 shadow-2xl shadow-black/30 sm:p-6 lg:p-8">
          <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/90">
            <div className="border-b border-white/10 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.32em] text-amber-300 sm:px-6">
              SCREEN
            </div>
            <div className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
              <div className="relative h-52 overflow-hidden rounded-[50%_50%_18%_18%/100%_100%_22%_22%] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_45%),linear-gradient(180deg,rgba(30,41,59,0.95),rgba(2,6,23,0.98))] shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:h-64 lg:h-72">
                <div className="absolute inset-x-8 top-6 h-3 rounded-full bg-white/10 blur-[2px] sm:inset-x-14 sm:top-8" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
              </div>
              <p className="mt-4 text-center text-sm text-slate-400">
                Seat map placeholder will appear here in the next step.
              </p>
            </div>
          </div>

          <div className="grid gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-amber-300">Seat Selection</p>
                <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                  Select Your Seats
                </h2>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-emerald-300">
                Live availability
              </span>
            </div>

            <SeatGrid
              selectedSeats={selectedSeats}
              seatStatuses={seatStatuses}
              onSeatToggle={handleSeatToggle}
            />

            <div className="grid gap-3 rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-4 sm:p-5">
              <p className="text-sm uppercase tracking-[0.28em] text-amber-300">Seat Legend</p>
              <div className="flex flex-wrap gap-3 text-sm">
                <LegendPill label="Available" className="border-emerald-400/30 bg-emerald-400/10 text-emerald-300" />
                <LegendPill label="Selected" className="border-sky-400/40 bg-sky-400/15 text-sky-200" />
                <LegendPill label="Booked by me" className="border-violet-400/50 bg-violet-400/15 text-violet-200" />
                <LegendPill label="Booked by others" className="border-rose-400/30 bg-rose-400/10 text-rose-300" />
              </div>
            </div>

            <div className="grid gap-4 rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-4 sm:p-5">
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                    Selected Seat Count
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {selectedSeats.length}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                    Selected Seat Numbers
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-200">
                    {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'No seats selected yet'}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                    Price Per Ticket
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-emerald-300">
                    Rs. {pricePerTicket.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                    Live Total Price
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    Rs. {totalPrice.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={selectedSeats.length === 0}
              onClick={handleContinue}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-orange-400 to-amber-300 px-5 py-3 font-semibold text-slate-950 transition duration-200 hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:brightness-100 sm:w-fit"
            >
              Continue to Summary
            </button>
          </div>
        </div>

        <BookingSummaryCard
          movie={movie}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          selectedSeats={selectedSeats}
          pricePerTicket={pricePerTicket}
          totalAmount={totalPrice}
        />
      </div>
    </section>
  )
}

function LegendPill({ label, className }) {
  return <span className={`rounded-full border px-3 py-1 text-xs font-medium ${className}`}>{label}</span>
}

export default SeatSelection