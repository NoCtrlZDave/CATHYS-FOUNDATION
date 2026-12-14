import { useEffect, useState } from 'react'
import { api } from '../../api/client'
import { toast } from 'sonner'

export default function AdminDonations() {
  const [items, setItems] = useState([])
  const token = localStorage.getItem('cf_token')
  const load = () => api.get('/donations', { headers: { Authorization: Bearer  } }).then(r => setItems(r.data)).catch(e => toast.error(e.message))
  useEffect(() => { load() }, [])
  const update = async (id, status) => { await api.patch(/donations/, { status }, { headers: { Authorization: Bearer  } }); toast.success('Updated'); load() }
  return (
    <div>
      <h1 className="font-heading text-3xl text-primary-dark">Donations</h1>
      <p className="mt-1 text-muted">Track donation records and payment status. Only mark verified after payment confirmation.</p>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <table className="min-w-full text-sm">
          <thead className="bg-cream text-left text-muted"><tr><th className="px-4 py-3">Reference</th><th className="px-4 py-3">Donor</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Date</th></tr></thead>
          <tbody>
            {items.length === 0 && <tr><td colSpan="5" className="px-4 py-8 text-center text-muted">No donation records yet.</td></tr>}
            {items.map(d => (
              <tr key={d._id} className="border-t border-cream-dark">
                <td className="px-4 py-3 font-medium text-primary">{d.reference}</td>
                <td className="px-4 py-3"><p className="font-medium text-ink">{d.anonymous ? 'Anonymous' : (d.fullName || '—')}</p><p className="text-xs text-muted">{d.email || ''}</p></td>
                <td className="px-4 py-3 font-semibold">{d.currency} {Number(d.amount).toLocaleString()}</td>
                <td className="px-4 py-3"><select defaultValue={d.status} onChange={e=>update(d._id, e.target.value)} className="rounded border border-cream-dark px-2 py-1.5 text-xs bg-white">{['initiated','pending','verified','failed'].map(s=><option key={s} value={s}>{s}</option>)}</select></td>
                <td className="px-4 py-3 text-muted">{new Date(d.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
