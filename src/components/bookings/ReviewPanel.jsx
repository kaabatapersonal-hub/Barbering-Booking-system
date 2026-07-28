import { useState } from 'react'

const BADGE_OPTIONS = [
  'Great Fade',
  'Punctual',
  'Attention to Detail',
  'Clean Lineup',
  'Friendly Vibes',
  'Sharp Finish',
]

const TIP_OPTIONS = ['10%', '15%', '20%', 'Custom']

function StarIcon({ filled }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill={filled ? '#D4AF37' : 'none'}
      stroke={filled ? '#D4AF37' : '#A0A0A8'}
      strokeWidth="1.5"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
    </svg>
  )
}

export default function ReviewPanel({ basePrice, onSubmit }) {
  const [rating, setRating] = useState(0)
  const [badges, setBadges] = useState([])
  const [tipOption, setTipOption] = useState('15%')
  const [customAmount, setCustomAmount] = useState('')

  function toggleBadge(badge) {
    setBadges((prev) => (prev.includes(badge) ? prev.filter((b) => b !== badge) : [...prev, badge]))
  }

  const tipAmount =
    tipOption === 'Custom'
      ? Number(customAmount) || 0
      : Math.round(basePrice * (Number(tipOption.replace('%', '')) / 100) * 100) / 100

  const total = Math.round((basePrice + tipAmount) * 100) / 100

  function handleSubmit() {
    onSubmit({ rating, badges, tip: tipOption, tipAmount })
  }

  return (
    <div className="rounded-card border border-gold/40 bg-gold/5 p-4 mt-3 space-y-4">
      <div>
        <p className="text-xs font-medium text-muted mb-2">How was it?</p>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} onClick={() => setRating(n)} aria-label={`${n} stars`} className="active:scale-95 transition-transform">
              <StarIcon filled={n <= rating} />
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-muted mb-2">What stood out?</p>
        <div className="flex flex-wrap gap-2">
          {BADGE_OPTIONS.map((badge) => {
            const selected = badges.includes(badge)
            return (
              <button
                key={badge}
                onClick={() => toggleBadge(badge)}
                className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors active:scale-95 transition-transform ${
                  selected
                    ? 'bg-gold border-gold text-bg'
                    : 'bg-card border-border text-muted hover:border-gold/40'
                }`}
              >
                {badge}
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-muted mb-2">Add a tip?</p>
        <div className="flex gap-2">
          {TIP_OPTIONS.map((opt) => (
            <button
              key={opt}
              onClick={() => setTipOption(opt)}
              className={`flex-1 py-2 rounded-btn text-sm font-medium border transition-colors active:scale-95 transition-transform ${
                tipOption === opt
                  ? 'bg-gold border-gold text-bg'
                  : 'bg-card border-border text-muted hover:border-gold/40'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {tipOption === 'Custom' && (
          <input
            type="number"
            min="0"
            step="0.01"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            placeholder="Enter $ amount"
            className="w-full mt-2 bg-card border border-border text-ink placeholder:text-muted/60 rounded-btn px-3 py-2 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
          />
        )}
        <p className="text-xs text-muted mt-2">
          Base ${basePrice.toFixed(2)} + Tip ${tipAmount.toFixed(2)} = Total{' '}
          <span className="text-ink font-semibold">${total.toFixed(2)}</span>
        </p>
      </div>

      <button
        onClick={handleSubmit}
        disabled={rating === 0}
        className="w-full py-3 rounded-btn bg-gold hover:bg-amber disabled:opacity-40 disabled:cursor-not-allowed text-bg font-heading font-bold text-sm uppercase tracking-wide transition-colors active:scale-95 transition-transform"
      >
        Submit Review
      </button>
    </div>
  )
}
