function TimeSelector({ showTimes = [], selectedTime, onSelectTime }) {
  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
          Select a Time
        </h3>
        <span className="text-xs text-slate-500">
          {showTimes.length} option{showTimes.length === 1 ? '' : 's'} available
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        {showTimes.map((time) => {
          const isSelected = selectedTime === time

          return (
            <button
              key={time}
              type="button"
              onClick={() => onSelectTime(time)}
              className={[
                'inline-flex min-h-11 items-center justify-center rounded-full border px-4 py-2 text-sm font-medium shadow-lg transition duration-200',
                'hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 hover:shadow-black/20 focus:outline-none focus:ring-2 focus:ring-amber-300/30',
                isSelected
                  ? 'border-amber-300/70 bg-gradient-to-r from-orange-400/25 to-amber-300/10 text-white shadow-lg shadow-orange-500/15 ring-1 ring-amber-300/30'
                  : 'border-white/10 bg-slate-950/80 text-slate-200',
              ].join(' ')}
              aria-pressed={isSelected}
            >
              {time}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default TimeSelector