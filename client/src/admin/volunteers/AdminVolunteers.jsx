import { useEffect, useState } from 'react'
import { api } from '../../api/client'
import { toast } from 'sonner'

export default function AdminVolunteers() {
  const [items, setItems] = useState([])
  const token = localStorage.getItem('cf_token')
  const load = () => api.get('/volunteers', { headers: { Authorization: Bearer  } }).then(r => setItems(r.data)).catch(e => toast.error(e.message))
  useEffect(() => { load() }, [])
  const update = async (id, status) => { await api.patch(/volunteers/, { status }, { headers: { Authorization: Bearer  } }); toast.success('Updated'); load() }
  return (
    <div>
      <h1 className="font-heading text-3xl text-primary-dark">Volunteer Registrations</h1>
      <p className="mt-1 text-muted">View and manage volunteer sign-ups.</p>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <table className="min-w-full text-sm">
          <thead className="bg-cream text-left text-muted"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Contact</th><th className="px-4 py-3">Skills</th><th className="px-4 py-3">Availability</th><th className="px-4 py-3">Status</th></tr></thead>
          <tbody>
            {items.length === 0 && <tr><td colSpan="5" className="px-4 py-8 text-center text-muted">No volunteers yet.</td></tr>}
            {items.map(v => (
              <tr key={v._id} className="border-t border-cream-dark align-top">
                <td className="px-4 py-3"><p className="font-medium text-ink">{v.fullName}</p><p className="text-xs text-muted">{v.location}</p></td>
                <td className="px-4 py-3 text-muted"><p>{v.email}</p><p className="text-xs">{v.phone}</p></td>
                <td className="px-4 py-3">{v.skills}</td>
                <td className="px-4 py-3">{v.availability}</td>
                <td className="px-4 py-3"><select defaultValue={v.status} onChange={e=>update(v._id, e.target.value)} className="rounded border border-cream-dark px-2 py-1.5 text-xs bg-white">{['new','contacted','active','archived'].map(s=><option key={s} value={s}>{s}</option>)}</select></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
