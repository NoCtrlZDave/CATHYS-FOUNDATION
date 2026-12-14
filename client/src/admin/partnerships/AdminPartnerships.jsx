import { useEffect, useState } from 'react'
import { api } from '../../api/client'
import { toast } from 'sonner'

export default function AdminPartnerships() {
  const [items, setItems] = useState([])
  const token = localStorage.getItem('cf_token')
  const load = () => api.get('/partnerships', { headers: { Authorization: `Bearer ${token}` } }).then(r => setItems(r.data)).catch(e => toast.error(e.message))
  useEffect(() => { load() }, [])
  const update = async (id, status) => { await api.patch(`/partnerships/${id}`, { status }, { headers: { Authorization: `Bearer ${token}` } }); toast.success('Updated'); load() }
  return (
    <div>
      <h1 className="font-heading text-3xl text-primary-dark">Partnership Requests</h1>
      <p className="mt-1 text-muted">Review and manage partnership enquiries.</p>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <table className="min-w-full text-sm">
          <thead className="bg-cream text-left text-muted"><tr><th className="px-4 py-3">Organisation</th><th className="px-4 py-3">Contact</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Message</th><th className="px-4 py-3">Status</th></tr></thead>
          <tbody>
            {items.length === 0 && <tr><td colSpan="5" className="px-4 py-8 text-center text-muted">No partnership requests yet.</td></tr>}
            {items.map(p => (
              <tr key={p._id} className="border-t border-cream-dark align-top">
                <td className="px-4 py-3"><p className="font-medium text-ink">{p.organisationName}</p><p className="text-xs text-muted">{p.reference}</p></td>
                <td className="px-4 py-3 text-muted"><p>{p.contactPerson}</p><p className="text-xs">{p.email}</p><p className="text-xs">{p.phone}</p></td>
                <td className="px-4 py-3">{p.category}</td>
                <td className="px-4 py-3 text-muted max-w-xs"><p className="line-clamp-3">{p.message}</p></td>
                <td className="px-4 py-3"><select defaultValue={p.status} onChange={e=>update(p._id, e.target.value)} className="rounded border border-cream-dark px-2 py-1.5 text-xs bg-white">{['new','reviewing','contacted','closed'].map(s=><option key={s} value={s}>{s}</option>)}</select></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
