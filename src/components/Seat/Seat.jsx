function Seat({ seatNumber, status = 'available', onClick }) {
  const isBooked = status === 'booked-mine' || status === 'booked-other'
  const isSelected = status === 'selected'
  const isAvailable = status === 'available'

  const stateClasses = {
    available:
      'border-emerald-400/30 bg-emerald-400/10 text-emerald-300 hover:-translate-y-0.5 hover:border-emerald-300/60 hover:bg-emerald-400/20 hover:shadow-lg hover:shadow-emerald-500/10',
    selected:
      'border-sky-400/70 bg-sky-400/20 text-sky-100 shadow-lg shadow-sky-500/20 scale-105 ring-1 ring-sky-300/30',
    'booked-mine':
      'cursor-not-allowed border-violet-400/50 bg-violet-400/15 text-violet-200 opacity-90',
    'booked-other':
      'cursor-not-allowed border-rose-400/30 bg-rose-400/10 text-rose-300 opacity-70',
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isBooked}
      aria-pressed={isSelected}
      className={[
        'inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl border px-3 py-2 text-sm font-semibold transition-all duration-300 ease-out sm:min-h-14 sm:min-w-14 sm:text-base',
        'focus:outline-none focus:ring-2 focus:ring-amber-300/30 disabled:transform-none disabled:shadow-none',
        isAvailable ? 'cursor-pointer' : '',
        stateClasses[status] ?? stateClasses.available,
      ].join(' ')}
    >
      {seatNumber}
    </button>
  )
}

export default Seat