const dateFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
})

function formatDate(dateValue) {
  const parsedDate = new Date(dateValue)

  if (Number.isNaN(parsedDate.getTime())) {
    return dateValue
  }

  return dateFormatter.format(parsedDate)
}

function DateSelector({ availableDates = [], selectedDate, onSelectDate }) {
  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
          Select a Date
        </h3>
        <span className="text-xs text-slate-500">
          {availableDates.length} option{availableDates.length === 1 ? '' : 's'} available
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {availableDates.map((date) => {
          const isSelected = selectedDate === date

          return (
            <button
              key={date}
              type="button"
              onClick={() => onSelectDate(date)}
              className={[
                'group flex min-h-24 flex-col justify-between rounded-[1.25rem] border p-4 text-left shadow-lg transition duration-200',
                'hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 hover:shadow-black/25 focus:outline-none focus:ring-2 focus:ring-amber-300/30',
                isSelected
                  ? 'border-amber-300/70 bg-gradient-to-br from-orange-400/25 to-amber-300/10 shadow-lg shadow-orange-500/15 ring-1 ring-amber-300/30'
                  : 'border-white/10 bg-slate-950/80',
              ].join(' ')}
              aria-pressed={isSelected}
            >
              <span className="text-xs uppercase tracking-[0.24em] text-slate-400 group-hover:text-slate-300">
                Available
              </span>
              <span className="text-base font-semibold text-white">{formatDate(date)}</span>
              <span className={[
                'text-sm font-medium transition-colors',
                isSelected ? 'text-amber-300' : 'text-slate-300 group-hover:text-white',
              ].join(' ')}>
                {isSelected ? 'Selected' : 'Choose this date'}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default DateSelector