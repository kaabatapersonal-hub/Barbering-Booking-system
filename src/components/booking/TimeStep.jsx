import { useMemo } from 'react'
import {
  nextNDays,
  todayISO,
  formatChipLabel,
  formatLongDate,
  formatTime12h,
  generateSlots,
} from '../../utils/slots'

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export default function TimeStep({
  isFirstAvailable,
  assignedBarberName,
  barbers,
  bookings,
  selectedBarberId,
  serviceDuration,
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
}) {
  const days = useMemo(() => nextNDays(7), [])
  const today = todayISO()

  const slots = useMemo(() => {
    if (isFirstAvailable || !selectedBarberId) return []
    return generateSlots(selectedBarberId, selectedDate, serviceDuration, bookings, barbers)
  }, [isFirstAvailable, selectedBarberId, selectedDate, serviceDuration, bookings, barbers])

  const hasAvailable = slots.some((s) => s.available)

  if (isFirstAvailable) {
    return (
      <div className="px-5 md:px-8">
        <h2 className="font-heading text-xl font-bold text-ink mb-1">Your earliest slot</h2>
        <p className="text-muted text-sm mb-5">We matched you with the soonest opening.</p>

        {selectedDate && selectedTime ? (
          <div className="rounded-card border border-gold bg-gold/10 p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-gold flex items-center justify-center shrink-0">
              <CheckIcon />
            </div>
            <div>
              <p className="text-ink font-heading font-semibold text-base">
                {formatLongDate(selectedDate)} · {formatTime12h(selectedTime)}
              </p>
              <p className="text-muted text-sm mt-0.5">with {assignedBarberName}</p>
            </div>
          </div>
        ) : (
          <div className="rounded-card border border-border bg-card p-5 text-center text-muted text-sm">
            No availability found in the next 7 days. Try choosing a barber directly.
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="px-5 md:px-8">
      <h2 className="font-heading text-xl font-bold text-ink mb-1">Pick a date &amp; time</h2>
      <p className="text-muted text-sm mb-5">Slots update live based on real availability.</p>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {days.map((date) => {
          const { weekday, day } = formatChipLabel(date)
          const isToday = date === today
          const isPast = date < today
          const isSelected = date === selectedDate
          return (
            <div key={date} className="flex flex-col items-center shrink-0 w-16">
              <span className={`text-[10px] font-semibold uppercase mb-1 h-3 ${isToday ? 'text-gold' : 'invisible'}`}>
                {isToday ? 'Today' : 'placeholder'}
              </span>
              <button
                disabled={isPast}
                onClick={() => onSelectDate(date)}
                className={`flex flex-col items-center justify-center w-16 py-3 rounded-card border transition-colors active:scale-95 transition-transform ${
                  isSelected
                    ? 'bg-gold border-gold text-bg'
                    : isPast
                      ? 'bg-card border-border text-muted/40 cursor-not-allowed'
                      : isToday
                        ? 'bg-card border-gold text-gold'
                        : 'bg-card border-border text-ink hover:border-gold/40'
                }`}
              >
                <span className="text-[11px] font-medium uppercase">{weekday}</span>
                <span className="text-lg font-heading font-bold leading-tight">{day}</span>
              </button>
            </div>
          )
        })}
      </div>

      <div className="mt-6">
        {!hasAvailable ? (
          <div className="rounded-card border border-border bg-card p-6 text-center">
            <p className="text-ink font-medium text-sm">Fully booked — try another day</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {slots.map((slot) => {
              const isSelected = slot.time === selectedTime
              return (
                <button
                  key={slot.time}
                  disabled={!slot.available}
                  onClick={() => onSelectTime(slot.time)}
                  className={`relative py-2.5 rounded-btn text-sm font-medium border transition-colors active:scale-95 transition-transform ${
                    isSelected
                      ? 'bg-gold border-gold text-bg font-bold'
                      : slot.available
                        ? 'bg-card border-border text-ink hover:border-gold/50 hover:text-gold'
                        : 'bg-transparent border-border/50 text-muted/40 cursor-not-allowed line-through'
                  }`}
                >
                  {formatTime12h(slot.time)}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
