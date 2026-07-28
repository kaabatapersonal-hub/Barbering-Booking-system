import { useMemo, useState } from 'react'
import { getBarbers, getBookings, updateBooking } from '../data/storage'
import { todayISO, addDays, formatTime12h } from '../utils/slots'
import { STATUS_COLORS, STATUS_OPTIONS } from '../utils/status'
import StatusBadge from '../components/StatusBadge'

const CHEVRON_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6' fill='none'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23A0A0A8' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"

function StatCard({ label, value, icon }) {
  return (
    <div className="relative rounded-card border border-border bg-card p-4">
      <span className="absolute top-3 right-3 text-[1.25rem] leading-none opacity-40 select-none">{icon}</span>
      <p className="text-2xl md:text-3xl font-heading font-bold text-gold">{value}</p>
      <p className="text-xs text-muted mt-1">{label}</p>
    </div>
  )
}

export default function Dashboard() {
  const barbers = useMemo(() => getBarbers(), [])
  const [selectedBarberId, setSelectedBarberId] = useState('all')
  const [bookings, setBookings] = useState(() => getBookings())

  const today = todayISO()

  function refresh() {
    setBookings(getBookings())
  }

  function handleStatusChange(id, status) {
    updateBooking(id, { status })
    refresh()
  }

  const filtered = useMemo(
    () => (selectedBarberId === 'all' ? bookings : bookings.filter((b) => b.barberId === selectedBarberId)),
    [bookings, selectedBarberId]
  )

  const stats = useMemo(() => {
    const totalRevenue = filtered
      .filter((b) => b.status === 'Completed')
      .reduce((sum, b) => sum + (b.servicePrice ?? 0), 0)
    const todaysAppointments = filtered.filter((b) => b.date === today).length
    const totalClients = new Set(filtered.map((b) => b.clientName)).size
    const completed = filtered.filter((b) => b.status === 'Completed').length
    return { totalRevenue, todaysAppointments, totalClients, completed }
  }, [filtered, today])

  const todayQueue = useMemo(
    () =>
      filtered
        .filter((b) => b.date === today && b.status !== 'Cancelled')
        .sort((a, b) => a.time.localeCompare(b.time)),
    [filtered, today]
  )

  const topServices = useMemo(() => {
    const weekAgo = addDays(today, -6)
    const weekBookings = filtered.filter((b) => b.date >= weekAgo && b.date <= today)
    const counts = {}
    weekBookings.forEach((b) => {
      counts[b.serviceName] = (counts[b.serviceName] ?? 0) + 1
    })
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4)
    const maxCount = entries[0]?.[1] ?? 0
    return { entries, maxCount }
  }, [filtered, today])

  return (
    <div className="pb-10 md:max-w-3xl md:mx-auto page-enter">
      <div className="px-5 md:px-8 pt-6">
        <h1 className="font-heading text-2xl font-bold text-ink mb-4">Barber Dashboard</h1>
      </div>

      <div className="flex gap-1 overflow-x-auto no-scrollbar border-b border-border px-5 md:px-8">
        {[{ id: 'all', name: 'All' }, ...barbers].map((b) => (
          <button
            key={b.id}
            onClick={() => setSelectedBarberId(b.id)}
            className={`shrink-0 flex items-center px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors active:scale-95 transition-transform ${
              selectedBarberId === b.id
                ? 'border-gold text-gold'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {b.avatar && <img src={b.avatar} alt={b.name} className="w-6 h-6 rounded-full inline mr-1" />}
            {b.name}
          </button>
        ))}
      </div>

      <div className="px-5 md:px-8 mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="Total Revenue" value={`$${stats.totalRevenue}`} icon="💰" />
        <StatCard label="Today's Appointments" value={stats.todaysAppointments} icon="📅" />
        <StatCard label="Total Clients" value={stats.totalClients} icon="👤" />
        <StatCard label="Completed" value={stats.completed} icon="✅" />
      </div>

      <div className="px-5 md:px-8 mt-8">
        <h2 className="font-heading text-lg font-semibold text-ink mb-4">Today's Queue</h2>

        {todayQueue.length === 0 ? (
          <div className="rounded-card border border-border bg-card p-6 text-center text-muted text-sm">
            No appointments scheduled today
          </div>
        ) : (
          <div className="relative">
            <div className="absolute left-[76px] top-2 bottom-2 w-0.5 bg-border" />
            {todayQueue.map((booking) => (
              <div key={booking.id} className="flex gap-3 relative">
                <div className="w-14 shrink-0 text-right pt-3">
                  <span className="text-xs font-semibold text-ink">{formatTime12h(booking.time)}</span>
                </div>
                <div className="w-4 shrink-0 flex justify-center pt-4">
                  <span
                    className="relative z-10 w-2.5 h-2.5 rounded-full ring-4 ring-bg"
                    style={{ backgroundColor: STATUS_COLORS[booking.status] ?? '#A0A0A8' }}
                  />
                </div>
                <div className="flex-1 pb-4 min-w-0">
                  <div className="rounded-card border border-border bg-card p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink truncate">{booking.clientName}</p>
                        <p className="text-xs text-muted mt-0.5">
                          {booking.serviceName} · {booking.serviceDuration} mins
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {booking.status === 'In Chair' && (
                          <span className="relative flex w-2 h-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                            <span className="relative inline-flex rounded-full w-2 h-2 bg-green-500" />
                          </span>
                        )}
                        <StatusBadge status={booking.status} size="sm" />
                      </div>
                    </div>

                    {booking.notes && (
                      <p className="text-xs text-muted mt-2 truncate">"{booking.notes}"</p>
                    )}

                    <div className="mt-3">
                      <select
                        value={booking.status}
                        onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                        className="appearance-none bg-bg border border-border text-ink text-xs font-medium rounded-btn pl-3 pr-8 py-2 outline-none focus:border-gold cursor-pointer bg-no-repeat"
                        style={{ backgroundImage: `url("${CHEVRON_SVG}")`, backgroundPosition: 'right 0.6rem center' }}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="px-5 md:px-8 mt-8">
        <h2 className="font-heading text-lg font-semibold text-ink mb-4">Top Services This Week</h2>

        {topServices.entries.length === 0 ? (
          <div className="rounded-card border border-border bg-card p-6 text-center text-muted text-sm">
            No bookings yet this week
          </div>
        ) : (
          <div className="rounded-card border border-border bg-card p-4 space-y-3.5">
            {topServices.entries.map(([name, count]) => (
              <div key={name} className="flex items-center gap-3">
                <span className="w-28 sm:w-36 shrink-0 text-sm text-ink truncate">{name}</span>
                <div className="flex-1 h-2 rounded-full bg-border/50 overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-gold"
                    style={{ width: `${(count / topServices.maxCount) * 100}%` }}
                  />
                </div>
                <span className="w-5 text-right text-sm text-muted">{count}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
