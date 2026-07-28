import { useMemo } from 'react'
import { Link } from 'react-router-dom'

const CONFETTI_COLORS = ['#D4AF37', '#E5A93C', '#F4F4F6']

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        size: 6 + Math.random() * 5,
        delay: Math.random() * 0.3,
        duration: 1.2 + Math.random() * 0.6,
        rounded: Math.random() > 0.5,
      })),
    []
  )

  return (
    <div className="absolute inset-x-0 top-0 h-56 pointer-events-none overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={p.rounded ? 'absolute rounded-full' : 'absolute rounded-sm'}
          style={{
            left: `${p.left}%`,
            top: '-10px',
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            animation: `confettiFall ${p.duration}s ease-in ${p.delay}s forwards`,
          }}
        />
      ))}
    </div>
  )
}

function CheckCircle() {
  return (
    <div className="w-20 h-20 rounded-full bg-gold flex items-center justify-center mx-auto">
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </div>
  )
}

export default function SuccessScreen({ booking }) {
  return (
    <div className="relative px-5 md:px-8 py-10 flex flex-col items-center text-center min-h-[70vh] justify-center page-enter">
      <Confetti />
      <CheckCircle />
      <h1 className="font-heading text-2xl font-bold text-ink mt-6">You're booked in!</h1>
      <p className="text-muted text-sm mt-1.5">We've saved your appointment.</p>

      <div className="w-full max-w-sm rounded-card border border-border bg-card p-5 mt-6 space-y-2 text-left">
        <div className="flex justify-between text-sm">
          <span className="text-muted">Service</span>
          <span className="text-ink font-medium text-right">{booking.serviceName}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Barber</span>
          <span className="text-ink font-medium text-right">{booking.barberName}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Date &amp; Time</span>
          <span className="text-ink font-medium text-right">{booking.dateTimeLabel}</span>
        </div>
      </div>

      <div className="w-full max-w-sm flex flex-col sm:flex-row gap-3 mt-8">
        <Link
          to="/bookings"
          className="flex-1 text-center bg-gold hover:bg-amber text-bg font-heading font-bold text-sm tracking-wide uppercase py-3.5 rounded-btn transition-colors active:scale-95 transition-transform"
        >
          View My Bookings
        </Link>
        <Link
          to="/"
          className="flex-1 text-center bg-transparent border border-border hover:border-gold/50 text-ink font-heading font-semibold text-sm tracking-wide uppercase py-3.5 rounded-btn transition-colors active:scale-95 transition-transform"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}
