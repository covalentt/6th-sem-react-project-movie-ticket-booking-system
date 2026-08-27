const sessionKey = (movieId, date, time) => `bookings_${movieId}_${date}_${time}`

function readSessionBookings(movieId, date, time) {
  if (!window.sessionStorage) {
    return []
  }

  try {
    const storedValue = window.sessionStorage.getItem(sessionKey(movieId, date, time))
    const parsedValue = storedValue ? JSON.parse(storedValue) : []
    return Array.isArray(parsedValue) ? parsedValue : []
  } catch {
    return []
  }
}

function seedOtherSeats() {
  const seats = []

  for (const row of 'ABCDEFGHIJ') {
    for (let seatNumber = 1; seatNumber <= 14; seatNumber += 1) {
      if (Math.random() < 0.25) {
        seats.push({ seat: `${row}${seatNumber}`, userEmail: null })
      }
    }
  }

  return seats
}

export function getSessionSeatBookings(movieId, date, time) {
  const key = sessionKey(movieId, date, time)
  const existingBookings = readSessionBookings(movieId, date, time)

  if (existingBookings.length > 0 || window.sessionStorage.getItem(key)) {
    return existingBookings
  }

  const seededBookings = seedOtherSeats()
  window.sessionStorage.setItem(key, JSON.stringify(seededBookings))
  return seededBookings
}

export function reserveSessionSeats(movieId, date, time, seats, userEmail) {
  const existingBookings = getSessionSeatBookings(movieId, date, time)
  const nextBookings = [
    ...existingBookings,
    ...seats.map((seat) => ({ seat, userEmail })),
  ]

  window.sessionStorage.setItem(sessionKey(movieId, date, time), JSON.stringify(nextBookings))
  return nextBookings
}
