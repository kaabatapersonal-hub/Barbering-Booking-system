import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getBarbers, getStyles } from '../data/storage'

const HERO_IMAGE = 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1400&q=80'

const CATEGORIES = ['All', 'Fade', 'Lineup', 'Beard', 'Full Cut', 'Design']

function ScissorsIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.5 15.5M8.5 8.5 20 20M8.7 12 6 14" />
    </svg>
  )
}

function LineupIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20 20 20 4 4Z" />
      <path d="M7 20v-3M10.5 20v-3M14 20v-3" />
    </svg>
  )
}

function BeardIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9.5" cy="8.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="8.5" r="0.9" fill="currentColor" stroke="none" />
      <path d="M6 8c0-2.8 2.7-5 6-5s6 2.2 6 5c0 3-1.3 4-1.9 6.3-.5 2-1.7 5.7-4.1 5.7s-3.6-3.7-4.1-5.7C7.3 12 6 11 6 8Z" />
    </svg>
  )
}

function BarberPoleIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="2.5" width="8" height="19" rx="4" />
      <path d="M8.5 6.5 15.5 10.5M8.5 10.5 15.5 14.5M8.5 14.5 15.5 18.5" />
    </svg>
  )
}

function DesignIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
    </svg>
  )
}

const CATEGORY_STYLES = {
  Fade: { gradient: 'linear-gradient(135deg, #1a1a2e, #16213e)', Icon: ScissorsIcon },
  Lineup: { gradient: 'linear-gradient(135deg, #0d1b2a, #1b263b)', Icon: LineupIcon },
  Beard: { gradient: 'linear-gradient(135deg, #1c1c21, #2d2d3a)', Icon: BeardIcon },
  'Full Cut': { gradient: 'linear-gradient(135deg, #12100e, #2b2d42)', Icon: BarberPoleIcon },
  Design: { gradient: 'linear-gradient(135deg, #0f0c29, #302b63)', Icon: DesignIcon },
}

function StyleCard({ style, barberName }) {
  const [imgError, setImgError] = useState(false)
  const { gradient, Icon } = CATEGORY_STYLES[style.category] ?? CATEGORY_STYLES['Full Cut']
  const showImage = style.image && !imgError

  return (
    <div className="group cursor-pointer rounded-card overflow-hidden bg-card border border-border transition-all duration-300 hover:border-gold/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/40">
      <div className="relative h-48 overflow-hidden">
        {showImage ? (
          <img
            src={style.image}
            alt={style.title}
            className="w-full h-48 object-cover"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-48 flex items-center justify-center" style={{ background: gradient }}>
            <Icon className="w-10 h-10 text-gold" />
          </div>
        )}

        {style.isBeforeAfter && (
          <span className="absolute top-3 left-3 text-[10px] font-semibold tracking-wide uppercase bg-black/50 backdrop-blur text-amber px-2.5 py-1 rounded-full border border-amber/40">
            B&amp;A
          </span>
        )}
        <span className="absolute top-3 right-3 text-[10px] font-semibold tracking-wide uppercase bg-black/50 backdrop-blur text-muted px-2.5 py-1 rounded-full border border-border">
          {style.category}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
      </div>
      <div className="p-3.5">
        <h3 className="font-heading text-sm font-semibold text-ink leading-snug">
          {style.title}
        </h3>
        <p className="text-xs text-muted mt-1">{barberName}</p>
      </div>
    </div>
  )
}

function Hero({ onBookNow, onViewStyles }) {
  return (
    <div className="relative h-[280px] md:h-[360px] overflow-hidden">
      <img
        src={HERO_IMAGE}
        alt="Sharper Barber Co. shop interior"
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.65)' }} />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5">
        <span
          className="text-gold font-semibold uppercase mb-3"
          style={{ fontSize: '0.65rem', letterSpacing: '0.2em' }}
        >
          Premium Barbershop Experience
        </span>
        <h1
          className="font-heading font-bold text-ink"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1 }}
        >
          Sharp Cuts.
          <br />
          Sharp Style.
        </h1>
        <p className="text-muted mt-3" style={{ fontSize: '0.9rem' }}>
          Book your chair at Sharper Barber Co.
        </p>
        <div className="flex items-center gap-3 mt-6">
          <button
            onClick={onBookNow}
            className="bg-gold hover:bg-amber text-bg font-heading font-bold text-sm px-6 py-3 rounded-btn transition-colors active:scale-95 transition-transform"
          >
            Book Now
          </button>
          <button
            onClick={onViewStyles}
            className="border border-ink/30 hover:border-gold/60 text-ink font-heading font-semibold text-sm px-6 py-3 rounded-btn transition-colors active:scale-95 transition-transform"
          >
            View Styles ↓
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('All')
  const gridRef = useRef(null)

  const barbers = useMemo(() => getBarbers(), [])
  const styles = useMemo(() => getStyles(), [])

  const barberMap = useMemo(() => {
    const map = {}
    barbers.forEach((b) => {
      map[b.id] = b.name
    })
    return map
  }, [barbers])

  const filteredStyles = useMemo(() => {
    if (activeCategory === 'All') return styles
    return styles.filter((s) => s.category === activeCategory)
  }, [styles, activeCategory])

  return (
    <div className="pb-28 md:pb-16 page-enter">
      <Hero onBookNow={() => navigate('/book')} onViewStyles={() => gridRef.current?.scrollIntoView({ behavior: 'smooth' })} />

      <div className="mt-6 px-5 md:px-8 overflow-x-auto no-scrollbar">
        <div className="flex gap-2 min-w-max">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors active:scale-95 transition-transform whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-gold text-[#121212] border-gold'
                  : 'bg-card text-muted border-border hover:text-ink hover:border-gold/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div ref={gridRef} className="mt-6 px-5 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {filteredStyles.map((style) => (
            <StyleCard
              key={style.id}
              style={style}
              barberName={barberMap[style.barberId] ?? 'Unknown'}
            />
          ))}
        </div>
        {filteredStyles.length === 0 && (
          <p className="text-center text-muted text-sm mt-16">
            No styles found in this category yet.
          </p>
        )}
      </div>

      <div className="fixed bottom-[64px] md:bottom-6 left-0 right-0 px-5 md:px-8 z-30 pointer-events-none">
        <div className="max-w-md mx-auto md:ml-auto md:mr-8 pointer-events-auto">
          <button
            onClick={() => navigate('/book')}
            className="w-full md:w-auto md:px-10 bg-gold hover:bg-amber text-[#121212] font-heading font-bold text-sm tracking-wide uppercase py-3.5 rounded-btn shadow-lg shadow-black/40 transition-colors active:scale-95 transition-transform"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  )
}
