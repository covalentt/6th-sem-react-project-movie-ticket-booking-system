const STORAGE_KEY = 'cinehub_bookings'

function readBookingsFromStorage() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return []
  }

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY)

    if (!storedValue) {
      return []
    }

    const parsedValue = JSON.parse(storedValue)

    return Array.isArray(parsedValue) ? parsedValue : []
  } catch {
    return []
  }
}

function writeBookingsToStorage(bookings) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
  } catch {
    // Ignore write failures to keep the app resilient.
  }
}

export function getBookings() {
  return readBookingsFromStorage()
}

export function saveBooking(newBooking) {
  const bookings = readBookingsFromStorage()
  const nextBookings = [...bookings, newBooking]

  writeBookingsToStorage(nextBookings)

  return newBooking
}

export function deleteBooking(bookingId) {
  const bookings = readBookingsFromStorage()
  const nextBookings = bookings.filter(
    (booking) => booking?.id !== bookingId && booking?.bookingId !== bookingId,
  )

  writeBookingsToStorage(nextBookings)

  return nextBookings
}

export function getBookedSeats(movieId, bookingDate, showTime) {
  const bookings = readBookingsFromStorage()

  return bookings
    .filter(
      (booking) =>
        String(booking?.movieId) === String(movieId) &&
        String(booking?.bookingDate) === String(bookingDate) &&
        String(booking?.showTime) === String(showTime),
    )
    .flatMap((booking) => booking?.selectedSeats ?? booking?.seats ?? [])
}
