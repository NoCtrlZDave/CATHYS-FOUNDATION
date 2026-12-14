import { Navigate, Outlet, Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, FileText, Users, Heart, Handshake, Calendar, Settings, LogOut, BookOpen, MessageSquareQuote } from 'lucide-react'

const nav = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/applications', label: 'Applications', icon: FileText },
  { to: '/admin/volunteers', label: 'Volunteers', icon: Users },
  { to: '/admin/donations', label: 'Donations', icon: Heart },
  { to: '/admin/partnerships', label: 'Partnerships', icon: Handshake },
  { to: '/admin/programmes', label: 'Programmes', icon: BookOpen },
  { to: '/admin/events', label: 'Events', icon: Calendar },
  { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

export default function AdminLayout() {
  const token = localStorage.getItem('cf_token')
  const admin = JSON.parse(localStorage.getItem('cf_admin') || 'null')
  const loc = useLocation()
  if (!token) return <Navigate to="/admin/login" replace />
  const logout = () => { localStorage.removeItem('cf_token'); localStorage.removeItem('cf_admin'); window.location.href = '/admin/login' }
  return (
    <div className="min-h-screen bg-cream flex">
      <aside className="hidden md:flex w-64 flex-col bg-primary-dark text-white">
        <div className="px-6 py-5 border-b border-white/10">
          <p className="font-heading text-lg text-gold-light">CATHYS EMPOWERMENT FOUNDATION</p>
          <p className="text-xs text-cream/60">Admin Dashboard</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {nav.map(({to,label,icon:I,end}) => {
            const active = end ? loc.pathname === to : loc.pathname.startsWith(to)
            return <Link key={to} to={to} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${active ? 'bg-white/10 text-white' : 'text-cream/75 hover:bg-white/5 hover:text-white'}`}><I size={18} />{label}</Link>
          })}
        </nav>
        <div className="p-4 border-t border-white/10">
          <p className="text-sm font-medium truncate">{admin?.name || 'Admin'}</p>
          <p className="text-xs text-cream/60 truncate">{admin?.email}</p>
          <button onClick={logout} className="mt-3 inline-flex items-center gap-2 text-sm text-cream/70 hover:text-white"><LogOut size={16}/> Sign out</button>
        </div>
      </aside>
      <div className="flex-1 min-w-0">
        <div className="md:hidden bg-primary-dark text-white px-4 py-3 flex items-center justify-between">
          <span className="font-heading text-gold-light">CATHYS Admin</span>
          <button onClick={logout} className="text-sm text-cream/80">Sign out</button>
        </div>
        <div className="md:hidden bg-white border-b border-cream-dark px-2 py-2 flex gap-1 overflow-x-auto">
          {nav.map(({to,label}) => <Link key={to} to={to} className={`px-3 py-2 text-xs rounded-full whitespace-nowrap ${loc.pathname===to ? 'bg-primary text-white' : 'text-muted'}`}>{label}</Link>)}
        </div>
        <main className="p-4 sm:p-6 lg:p-8"><Outlet /></main>
      </div>
    </div>
  )
}


