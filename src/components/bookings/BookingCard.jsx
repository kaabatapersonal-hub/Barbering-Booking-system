import { formatLongDate, formatTime12h } from '../../utils/slots'
import { STATUS_COLORS } from '../../utils/status'
import StatusBadge from '../StatusBadge'
import ReviewPanel from './ReviewPanel'

function ChevronIcon({ open }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#A0A0A8"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function StarIcon({ filled }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? '#D4AF37' : 'none'} stroke="#D4AF37" strokeWidth="1.5">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
    </svg>
  )
}

export default function BookingCard({
  booking,
  isExpanded,
  onToggleExpand,
  onCancel,
  isReviewOpen,
  onOpenReview,
  onSubmitReview,
}) {
  const dateTimeLabel = `${formatLongDate(booking.date)} · ${formatTime12h(booking.time)}`
  const alreadyRated = booking.status === 'Completed' && !!booking.rating
  const needsReview = booking.status === 'Completed' && !booking.rating
  const borderColor = STATUS_COLORS[booking.status] ?? '#2A2A32'

  return (
    <div
      className="rounded-card border border-border bg-card overflow-hidden"
      style={{ borderLeft: `4px solid ${borderColor}` }}
    >
      <button onClick={onToggleExpand} className="w-full text-left p-4 active:scale-95 transition-transform">
        <div className="flex items-center justify-between gap-2">
          <StatusBadge status={booking.status} />
          <ChevronIcon open={isExpanded} />
        </div>
        <div className="flex items-center justify-between gap-2 mt-2">
          <p className="text-sm text-ink font-medium truncate">
            {booking.barberName} <span className="text-muted">·</span> {booking.serviceName}
          </p>
          <p className="text-xs text-muted shrink-0">
            {booking.status === 'Confirmed' && '📅 '}
            {dateTimeLabel}
          </p>
        </div>
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 border-t border-border pt-3 space-y-3">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-muted">Client</p>
              <p className="text-ink font-medium">{booking.clientName}</p>
            </div>
            <div>
              <p className="text-xs text-muted">Phone</p>
              <p className="text-ink font-medium">{booking.phone}</p>
            </div>
          </div>

          {booking.notes && (
            <div>
              <p className="text-xs text-muted">Notes</p>
              <p className="text-sm text-ink mt-0.5">{booking.notes}</p>
            </div>
          )}

          {booking.referencePhoto && (
            <span className="inline-block text-xs font-medium bg-border/60 text-muted px-2.5 py-1 rounded-full">
              📎 {booking.referencePhoto}
            </span>
          )}

          {alreadyRated && (
            <div className="flex items-center flex-wrap gap-3 pt-1">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <StarIcon key={n} filled={n <= booking.rating} />
                ))}
              </div>
              {(booking.badges ?? []).map((badge) => (
                <span key={badge} className="text-xs font-medium bg-border/60 text-muted px-2.5 py-1 rounded-full">
                  {badge}
                </span>
              ))}
              <span className="text-xs font-medium text-gold">Thanks for your review ✓</span>
            </div>
          )}

          {booking.status === 'Confirmed' && (
            <button
              onClick={onCancel}
              className="text-sm font-semibold text-red-400 border border-red-400/50 hover:bg-red-400/10 rounded-btn px-4 py-2 transition-colors active:scale-95 transition-transform"
            >
              Cancel Booking
            </button>
          )}

          {needsReview && !isReviewOpen && (
            <button
              onClick={onOpenReview}
              className="text-sm font-semibold text-bg bg-gold hover:bg-amber rounded-btn px-4 py-2 transition-colors active:scale-95 transition-transform"
            >
              Leave a Review
            </button>
          )}

          {needsReview && isReviewOpen && (
            <ReviewPanel basePrice={booking.servicePrice} onSubmit={onSubmitReview} />
          )}
        </div>
      )}
    </div>
  )
}
