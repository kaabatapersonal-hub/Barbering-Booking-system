import { Outlet } from 'react-router-dom'
import TopNav from './TopNav'
import BottomNav from './BottomNav'

export default function Layout() {
  return (
    <div className="min-h-screen bg-bg text-ink font-body">
      <TopNav />
      <main className="pb-24 md:pb-10">
        <Outlet />
        <p className="text-center text-muted mt-10 pb-2" style={{ fontSize: '0.7rem' }}>
          Sharper Barber Co. · Built with React
        </p>
      </main>
      <BottomNav />
    </div>
  )
}
