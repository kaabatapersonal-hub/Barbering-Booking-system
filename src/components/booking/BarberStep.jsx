function CheckBadge() {
  return (
    <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-gold flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </div>
  )
}

function StarIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="#D4AF37" stroke="#D4AF37" strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
    </svg>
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

export default function BarberStep({ barbers, selectedBarberId, onSelectBarber }) {
  return (
    <div className="px-5 md:px-8">
      <h2 className="font-heading text-xl font-bold text-ink mb-1">Choose a barber</h2>
      <p className="text-muted text-sm mb-5">Pick your regular, or let us find you the fastest slot.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          onClick={() => onSelectBarber('first-available')}
          className={`relative text-left rounded-card border p-4 flex items-center gap-4 transition-colors active:scale-95 transition-transform ${
            selectedBarberId === 'first-available'
              ? 'border-gold bg-gold/10'
              : 'border-border bg-card hover:border-gold/40'
          }`}
        >
          {selectedBarberId === 'first-available' && <CheckBadge />}
          <div className="w-12 h-12 rounded-full bg-border flex items-center justify-center shrink-0">
            <ScissorsIcon className="w-5 h-5 text-gold" />
          </div>
          <div className="pr-6">
            <h3 className="font-heading text-base font-semibold text-ink">First Available</h3>
            <p className="text-xs text-muted mt-0.5">We'll find the earliest open slot</p>
          </div>
        </button>

        {barbers.map((barber) => {
          const isSelected = selectedBarberId === barber.id
          return (
            <button
              key={barber.id}
              onClick={() => onSelectBarber(barber.id)}
              className={`relative text-left rounded-card border p-4 flex items-start gap-4 transition-colors active:scale-95 transition-transform ${
                isSelected ? 'border-gold bg-gold/10' : 'border-border bg-card hover:border-gold/40'
              }`}
            >
              {isSelected && <CheckBadge />}
              <img
                src={barber.avatar}
                alt={barber.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-[#2A2A32] shrink-0"
              />
              <div className="pr-6 min-w-0">
                <h3 className="font-heading text-base font-semibold text-ink">{barber.name}</h3>
                <p className="text-xs text-muted mt-0.5">{barber.title}</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {barber.specialties.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-medium bg-border/60 text-muted px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <StarIcon />
                  <span className="text-xs text-ink font-medium">{barber.rating}</span>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
