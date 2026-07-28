import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/book', label: 'Book' },
  { to: '/bookings', label: 'My Bookings' },
  { to: '/dashboard', label: 'Dashboard' },
]

export default function TopNav() {
  return (
    <header className="hidden md:flex sticky top-0 z-40 items-center justify-between px-8 py-4 bg-bg/90 backdrop-blur border-b border-border">
      <div className="flex items-center gap-2">
        <span className="font-heading text-xl font-bold text-ink tracking-tight">
          Sharper<span className="text-gold">.</span>
        </span>
      </div>
      <nav className="flex items-center gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `px-4 py-2 rounded-btn text-sm font-medium transition-colors ${
                isActive
                  ? 'text-gold bg-gold/10'
                  : 'text-muted hover:text-ink hover:bg-card'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
