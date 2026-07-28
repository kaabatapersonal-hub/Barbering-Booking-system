import { useState } from 'react'

const CATEGORIES = ['Full Cut', 'Just Shaping']

function CheckBadge() {
  return (
    <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-gold flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </div>
  )
}

function ScissorsIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.5 15.5M8.5 8.5 20 20M8.7 12 6 14" />
    </svg>
  )
}

export default function ServiceStep({ services, selectedService, onSelectService, usual, onUseUsual }) {
  const [activeCategory, setActiveCategory] = useState(
    selectedService?.category ?? CATEGORIES[0]
  )

  const filtered = services.filter((s) => s.category === activeCategory)

  return (
    <div className="px-5 md:px-8">
      <h2 className="font-heading text-xl font-bold text-ink mb-1">Choose a service</h2>
      <p className="text-muted text-sm mb-5">What are we doing today?</p>

      {usual && (
        <div className="mb-5 rounded-card border border-gold/40 bg-gold/10 p-4 flex items-center justify-between gap-3 flex-wrap">
          <p className="text-sm text-ink">
            Last time: <span className="font-semibold">{usual.serviceName}</span> with{' '}
            <span className="font-semibold">{usual.barberName}</span> — use again?
          </p>
          <button
            onClick={onUseUsual}
            className="shrink-0 bg-gold hover:bg-amber text-bg text-xs font-bold uppercase tracking-wide px-4 py-2 rounded-btn transition-colors active:scale-95 transition-transform"
          >
            Book My Usual
          </button>
        </div>
      )}

      <div className="flex gap-2 mb-5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-1 py-2.5 rounded-btn text-sm font-semibold border transition-colors active:scale-95 transition-transform ${
              activeCategory === cat
                ? 'bg-gold text-bg border-gold'
                : 'bg-card text-muted border-border hover:text-ink hover:border-gold/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filtered.map((service) => {
          const isSelected = selectedService?.id === service.id
          return (
            <button
              key={service.id}
              onClick={() => onSelectService(service)}
              className={`relative text-left rounded-card border p-4 transition-colors active:scale-95 transition-transform ${
                isSelected
                  ? 'border-gold bg-gold/10'
                  : 'border-border bg-card hover:border-gold/40'
              }`}
            >
              {isSelected && <CheckBadge />}
              {service.popular && (
                <span className="inline-block mb-2 text-[10px] font-semibold tracking-wide uppercase bg-amber/20 text-amber px-2 py-1 rounded-full">
                  Popular
                </span>
              )}
              <h3 className="font-heading text-base font-semibold text-ink pr-6">
                {service.title}
              </h3>
              <div className="flex items-center gap-2 mt-2 text-sm">
                <ScissorsIcon className="w-3.5 h-3.5 text-gold shrink-0" />
                <span className="text-gold font-bold">${service.price}</span>
                <span className="text-muted">·</span>
                <span className="text-muted">{service.duration} mins</span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
