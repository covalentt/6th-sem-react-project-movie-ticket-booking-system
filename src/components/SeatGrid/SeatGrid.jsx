import Seat from '../Seat/Seat.jsx'

const rowLabels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']
const seatNumbers = Array.from({ length: 14 }, (_, index) => index + 1)

function SeatGrid({ selectedSeats = [], seatStatuses = {}, onSeatToggle }) {
  return (
    <div className="grid gap-4">
      <div className="overflow-x-auto rounded-[1.5rem] border border-white/10 bg-slate-950/80 p-4 shadow-xl shadow-black/20 sm:p-6">
        <div className="mb-8 grid justify-items-center gap-3">
          <div className="h-10 w-[78%] rounded-[50%_50%_16%_16%/100%_100%_25%_25%] border border-amber-300/50 bg-gradient-to-b from-amber-200/30 to-transparent shadow-[0_12px_30px_rgba(251,191,36,0.15)]" />
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300">SCREEN</span>
        </div>
        {rowLabels.map((rowLabel) => (
          <div key={rowLabel} className="flex min-w-max items-center justify-center gap-3" style={{ paddingInline: `${Math.abs(4.5 - rowLabels.indexOf(rowLabel)) * 3}px` }}>
            <span className="w-6 text-center text-xs font-semibold uppercase tracking-[0.24em] text-slate-400 sm:w-8">
              {rowLabel}
            </span>

            <div className="grid grid-cols-[repeat(7,minmax(0,1fr))_auto_repeat(7,minmax(0,1fr))] items-center gap-2 sm:gap-3">
              {seatNumbers.map((seatNumber) => {
                const seatId = `${rowLabel}${seatNumber}`

                return (
                  <span key={seatId} className={seatNumber === 8 ? 'contents' : undefined}>
                    {seatNumber === 8 ? <span className="mx-1 h-full min-h-12 w-2 sm:min-h-14" /> : null}
                    <Seat
                      seatNumber={seatNumber}
                      status={seatStatuses[seatId] ?? (selectedSeats.includes(seatId) ? 'selected' : 'available')}
                      onClick={() => onSeatToggle(seatId)}
                    />
                  </span>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
        <LegendChip label="Available" className="border-emerald-400/30 bg-emerald-400/10 text-emerald-300" />
        <LegendChip label="Selected" className="border-sky-400/40 bg-sky-400/15 text-sky-200" />
        <LegendChip label="Booked by me" className="border-violet-400/50 bg-violet-400/15 text-violet-200" />
        <LegendChip label="Booked by others" className="border-rose-400/30 bg-rose-400/10 text-rose-300" />
      </div>
    </div>
  )
}

function LegendChip({ label, className }) {
  return <span className={`rounded-full border px-3 py-1 text-xs font-medium ${className}`}>{label}</span>
}

export default SeatGrid