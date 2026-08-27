function BookingSummaryCard({
  movie,
  selectedDate,
  selectedTime,
  selectedSeats = [],
  pricePerTicket = 0,
  totalAmount = 0,
}) {
  if (!movie) {
    return null
  }

  return (
    <aside className="lg:sticky lg:top-28">
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/85 shadow-2xl shadow-black/30">
        <div className="relative">
          <img
            src={movie.poster}
            alt={`${movie.title} poster`}
            className="h-72 w-full object-cover sm:h-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-300">Booking Summary</p>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              {movie.title}
            </h2>
          </div>
        </div>

        <div className="grid gap-5 p-5 sm:p-6">
          <div className="grid gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-4 sm:grid-cols-2">
            <SummaryItem label="Selected Date" value={selectedDate ?? 'Not selected'} />
            <SummaryItem label="Show Time" value={selectedTime ?? 'Not selected'} />
            <SummaryItem label="Ticket Price" value={`Rs. ${Number(pricePerTicket).toFixed(2)}`} />
            <SummaryItem label="Number of Tickets" value={String(selectedSeats.length)} />
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-4 sm:p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Selected Seats</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedSeats.length > 0 ? (
                selectedSeats.map((seat) => (
                  <span
                    key={seat}
                    className="rounded-full border border-sky-400/30 bg-sky-400/15 px-3 py-1 text-sm font-medium text-sky-200"
                  >
                    {seat}
                  </span>
                ))
              ) : (
                <span className="text-sm text-slate-400">No seats selected</span>
              )}
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-gradient-to-r from-orange-400/15 to-amber-300/10 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Total Amount</p>
                <p className="mt-2 text-3xl font-semibold text-white">
                  Rs. {Number(totalAmount).toFixed(2)}
                </p>
              </div>
              <div className="text-right text-sm text-slate-300">
                <p className="font-medium text-white">{movie.genre}</p>
                <p>{movie.duration}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}

function SummaryItem({ label, value }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-semibold text-white sm:text-base">{value}</p>
    </div>
  )
}

export default BookingSummaryCard