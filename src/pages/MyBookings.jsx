import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getBookings, updateBooking } from '../data/storage'
import { ACTIVE_STATUSES } from '../utils/status'
import BookingCard from '../components/bookings/BookingCard'

function ScissorsIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.5 15.5M8.5 8.5 20 20M8.7 12 6 14" />
    </svg>
  )
}

function sortBookings(bookings) {
  return [...bookings].sort((a, b) => {
    const aActive = ACTIVE_STATUSES.includes(a.status) ? 0 : 1
    const bActive = ACTIVE_STATUSES.includes(b.status) ? 0 : 1
    if (aActive !== bActive) return aActive - bActive
    return `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
  })
}

export default function MyBookings() {
  const [bookings, setBookings] = useState(() => getBookings())
  const [expandedId, setExpandedId] = useState(null)
  const [reviewOpenId, setReviewOpenId] = useState(null)

  const sorted = useMemo(() => sortBookings(bookings), [bookings])

  function refresh() {
    setBookings(getBookings())
  }

  function handleToggleExpand(id) {
    setExpandedId((current) => (current === id ? null : id))
    setReviewOpenId(null)
  }

  function handleCancel(id) {
    if (!window.confirm('Cancel this booking?')) return
    updateBooking(id, { status: 'Cancelled' })
    refresh()
  }

  function handleSubmitReview(id, reviewData) {
    updateBooking(id, reviewData)
    setReviewOpenId(null)
    refresh()
  }

  if (bookings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center px-6 py-24 min-h-[60vh] page-enter">
        <ScissorsIcon className="w-10 h-10 text-border mb-4" />
        <h1 className="font-heading text-xl font-bold text-ink mb-1">No bookings yet</h1>
        <p className="text-muted text-sm mb-6 max-w-xs">
          Your booking history is empty. Book your first cut and it'll show here.
        </p>
        <Link
          to="/book"
          className="bg-gold hover:bg-amber text-bg font-heading font-bold text-sm tracking-wide uppercase px-6 py-3 rounded-btn transition-colors active:scale-95 transition-transform"
        >
          Book Now
        </Link>
      </div>
    )
  }

  return (
    <div className="px-5 md:px-8 py-6 md:max-w-2xl md:mx-auto page-enter">
      <div className="flex items-center justify-between mb-5">
        <h1 className="font-heading text-2xl font-bold text-ink">My Bookings</h1>
        <span className="text-xs font-semibold text-muted bg-border/60 px-3 py-1.5 rounded-full">
          {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'}
        </span>
      </div>

      <div className="space-y-3">
        {sorted.map((booking) => (
          <BookingCard
            key={booking.id}
            booking={booking}
            isExpanded={expandedId === booking.id}
            onToggleExpand={() => handleToggleExpand(booking.id)}
            onCancel={() => handleCancel(booking.id)}
            isReviewOpen={reviewOpenId === booking.id}
            onOpenReview={() => setReviewOpenId(booking.id)}
            onSubmitReview={(reviewData) => handleSubmitReview(booking.id, reviewData)}
          />
        ))}
      </div>
    </div>
  )
}
