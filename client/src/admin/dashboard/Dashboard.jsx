import { useEffect, useState } from 'react'
import { api } from '../../api/client'
import { Users, FileText, Heart, Handshake, Calendar, Mail } from 'lucide-react'

function Card({ label, value, icon: I }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
      <div className="flex items-center justify-between"><p className="text-sm text-muted">{label}</p><div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><I size={18} /></div></div>
      <p className="mt-3 font-heading text-3xl text-primary-dark">{value ?? '—'}</p>
    </div>
  )
}

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [err, setErr] = useState('')
  useEffect(() => {
    const token = localStorage.getItem('cf_token')
    api.get('/stats', { headers: { Authorization: Bearer  } })
      .then(r => setData(r.data)).catch(e => setErr(e.message))
  }, [])
  const s = data?.stats || {}
  return (
    <div>
      <h1 className="font-heading text-3xl text-primary-dark">Dashboard</h1>
      <p className="mt-1 text-muted">Overview of CATHYS EMPOWERMENT FOUNDATION activity.</p>
      {err && <div className="mt-4 rounded-lg bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800">Could not load live stats ({err}). Start the server and MongoDB to see real data.</div>}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Card label="Total Applications" value={s.applications} icon={FileText} />
        <Card label="Pending Applications" value={s.pendingApplications} icon={FileText} />
        <Card label="Approved Applications" value={s.approvedApplications} icon={FileText} />
        <Card label="Volunteer Registrations" value={s.volunteers} icon={Users} />
        <Card label="Donation Records" value={s.donations} icon={Heart} />
        <Card label="Partnership Requests" value={s.partnerships} icon={Handshake} />
        <Card label="Event Registrations" value={s.eventRegistrations} icon={Calendar} />
        <Card label="Contact Messages" value={s.messages} icon={Mail} />
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <h2 className="font-heading text-xl text-primary-dark">Recent Applications</h2>
          <div className="mt-4 space-y-3">
            {(data?.recentApplications || []).length === 0 && <p className="text-sm text-muted">No applications yet.</p>}
            {(data?.recentApplications || []).map(a => (
              <div key={a._id} className="flex items-center justify-between gap-4 border-b border-cream-dark pb-3 last:border-0">
                <div><p className="text-sm font-medium text-ink">{a.fullName}</p><p className="text-xs text-muted">{a.programme} · {a.reference}</p></div>
                <span className="text-xs rounded-full bg-cream px-2.5 py-1 text-muted capitalize">{a.status}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <h2 className="font-heading text-xl text-primary-dark">Recent Donations</h2>
          <div className="mt-4 space-y-3">
            {(data?.recentDonations || []).length === 0 && <p className="text-sm text-muted">No donation records yet.</p>}
            {(data?.recentDonations || []).map(d => (
              <div key={d._id} className="flex items-center justify-between gap-4 border-b border-cream-dark pb-3 last:border-0">
                <div><p className="text-sm font-medium text-ink">{d.anonymous ? 'Anonymous' : (d.fullName || 'Donor')}</p><p className="text-xs text-muted">{d.reference}</p></div>
                <div className="text-right"><p className="text-sm font-semibold text-primary">{d.currency} {Number(d.amount).toLocaleString()}</p><p className="text-xs text-muted capitalize">{d.status}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
