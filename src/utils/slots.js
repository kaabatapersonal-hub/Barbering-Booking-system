const SLOT_INTERVAL = 15

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

function toHHMM(mins) {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export function formatDateISO(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function addDays(dateISO, n) {
  const [y, m, d] = dateISO.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  date.setDate(date.getDate() + n)
  return formatDateISO(date)
}

export function todayISO() {
  return formatDateISO(new Date())
}

export function nextNDays(n, startISO = todayISO()) {
  return Array.from({ length: n }, (_, i) => addDays(startISO, i))
}

export function formatChipLabel(dateISO) {
  const [y, m, d] = dateISO.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' })
  return { weekday, day: d }
}

export function formatLongDate(dateISO) {
  const [y, m, d] = dateISO.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })
}

export function formatTime12h(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

// generateSlots(barberId, date, serviceDuration, bookings, barbers)
// Walks the barber's working hours in 15-minute increments. A slot is
// available only if it doesn't overlap an existing booking and fits
// entirely before closing time.
export function generateSlots(barberId, date, serviceDuration, bookings, barbers) {
  const barber = barbers.find((b) => b.id === barberId)
  if (!barber) return []

  const startMin = toMinutes(barber.workingHours.start)
  const endMin = toMinutes(barber.workingHours.end)

  const dayBookings = bookings.filter(
    (b) => b.barberId === barberId && b.date === date && b.status !== 'cancelled'
  )

  const isToday = date === todayISO()
  const now = new Date()
  const nowMin = now.getHours() * 60 + now.getMinutes()

  const slots = []
  for (let start = startMin; start < endMin; start += SLOT_INTERVAL) {
    const slotEnd = start + serviceDuration
    const withinHours = slotEnd <= endMin
    const isPast = isToday && start <= nowMin
    const overlaps = dayBookings.some((b) => {
      const bStart = toMinutes(b.time)
      const bEnd = bStart + b.serviceDuration
      return start < bEnd && slotEnd > bStart
    })
    slots.push({
      time: toHHMM(start),
      available: withinHours && !isPast && !overlaps,
    })
  }
  return slots
}

// Scans every barber across today + next 7 days and returns the single
// earliest available slot, auto-assigning whichever barber has it.
export function findFirstAvailable(barbers, bookings, serviceDuration, startISO = todayISO()) {
  const days = nextNDays(8, startISO)

  for (const date of days) {
    let best = null
    for (const barber of barbers) {
      const slots = generateSlots(barber.id, date, serviceDuration, bookings, barbers)
      const firstAvail = slots.find((s) => s.available)
      if (firstAvail && (!best || firstAvail.time < best.time)) {
        best = { barberId: barber.id, date, time: firstAvail.time }
      }
    }
    if (best) return best
  }
  return null
}
