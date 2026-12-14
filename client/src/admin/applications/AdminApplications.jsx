import { useEffect, useState } from 'react'
import { api } from '../../api/client'
import { toast } from 'sonner'

export default function AdminApplications() {
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  const token = localStorage.getItem('cf_token')
  const load = () => api.get('/applications', { headers: { Authorization: Bearer  } }).then(r => setItems(r.data)).catch(e => toast.error(e.message))
  useEffect(() => { load() }, [])
  const update = async (id, status) => { await api.patch(/applications/, { status }, { headers: { Authorization: Bearer  } }); toast.success('Updated'); load() }
  const filtered = items.filter(i => [i.fullName,i.email,i.programme,i.reference,i.status].join(' ').toLowerCase().includes(q.toLowerCase()))
  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><h1 className="font-heading text-3xl text-primary-dark">Programme Applications</h1><p className="mt-1 text-muted">Review and manage beneficiary applications.</p></div>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search applications..." className="rounded-lg border border-cream-dark px-4 py-2.5 text-sm w-full sm:w-72" />
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <table className="min-w-full text-sm">
          <thead className="bg-cream text-left text-muted"><tr><th className="px-4 py-3">Reference</th><th className="px-4 py-3">Name</th><th className="px-4 py-3">Programme</th><th className="px-4 py-3">Contact</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Action</th></tr></thead>
          <tbody>
            {filtered.length === 0 && <tr><td colSpan="6" className="px-4 py-8 text-center text-muted">No applications found.</td></tr>}
            {filtered.map(a => (
              <tr key={a._id} className="border-t border-cream-dark align-top">
                <td className="px-4 py-3 font-medium text-primary">{a.reference}</td>
                <td className="px-4 py-3"><p className="font-medium text-ink">{a.fullName}</p><p className="text-xs text-muted">{a.location}</p></td>
                <td className="px-4 py-3">{a.programme}</td>
                <td className="px-4 py-3 text-muted"><p>{a.email}</p><p className="text-xs">{a.phone}</p></td>
                <td className="px-4 py-3"><span className="rounded-full bg-cream px-2.5 py-1 text-xs capitalize">{a.status}</span></td>
                <td className="px-4 py-3">
                  <select defaultValue={a.status} onChange={e=>update(a._id, e.target.value)} className="rounded border border-cream-dark px-2 py-1.5 text-xs bg-white">
                    {['pending','in_review','approved','rejected'].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
