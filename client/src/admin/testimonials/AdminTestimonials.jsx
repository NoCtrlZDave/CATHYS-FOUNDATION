import { useEffect, useState } from 'react'
import { api } from '../../api/client'
import { toast } from 'sonner'
import { Plus, Pencil, Trash2, X } from 'lucide-react'

const empty = { name: '', programme: '', location: '', image: '', quote: '', outcome: '', published: true, order: 0 }
const input = 'w-full rounded-lg border border-[#ddd3c6] bg-white px-4 py-3 text-[14px] text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10'

export default function AdminTestimonials() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [saving, setSaving] = useState(false)
  const token = localStorage.getItem('cf_token')
  const auth = { headers: { Authorization: `Bearer ${token}` } }

  const load = () => api.get('/testimonials', auth).then(r => setItems(r.data)).catch(e => toast.error(e.message))
  useEffect(() => { load() }, [])

  const openNew = () => { setForm(empty); setEditing('new') }
  const openEdit = (item) => { setForm({ ...empty, ...item }); setEditing(item._id) }
  const close = () => { setEditing(null); setForm(empty) }
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editing === 'new') await api.post('/testimonials', form, auth)
      else await api.patch(`/testimonials/${editing}`, form, auth)
      toast.success('Testimonial saved')
      close(); load()
    } catch (err) { toast.error(err.message) } finally { setSaving(false) }
  }

  const remove = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return
    try { await api.delete(`/testimonials/${id}`, auth); toast.success('Deleted'); load() } catch (err) { toast.error(err.message) }
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl text-primary-dark">Success Stories / Testimonials</h1>
          <p className="mt-1 text-muted">Add, edit, or remove beneficiary testimonials shown on the website. Publish only with consent.</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-primary-dark transition-colors self-start"><Plus size={16} /> Add testimonial</button>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/30 flex items-start justify-center p-4 overflow-y-auto">
          <form onSubmit={save} className="w-full max-w-2xl bg-white border border-[#e8e0d5] p-6 sm:p-8 my-8 shadow-xl">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-heading text-2xl text-primary-dark">{editing === 'new' ? 'Add testimonial' : 'Edit testimonial'}</h2>
              <button type="button" onClick={close} className="p-2 text-muted hover:text-ink" aria-label="Close"><X size={20} /></button>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div><label className="block text-[13px] font-medium text-ink mb-1.5">Name *</label><input value={form.name} onChange={set('name')} required className={input} placeholder="Beneficiary name/initials" /></div>
              <div><label className="block text-[13px] font-medium text-ink mb-1.5">Programme</label><input value={form.programme} onChange={set('programme')} className={input} placeholder="e.g. Hairdressing" /></div>
              <div><label className="block text-[13px] font-medium text-ink mb-1.5">Location</label><input value={form.location} onChange={set('location')} className={input} placeholder="e.g. Umuahia, Abia State" /></div>
              <div><label className="block text-[13px] font-medium text-ink mb-1.5">Outcome</label><input value={form.outcome} onChange={set('outcome')} className={input} placeholder="Short outcome" /></div>
              <div className="sm:col-span-2"><label className="block text-[13px] font-medium text-ink mb-1.5">Image URL (use a real/consented photo)</label><input value={form.image} onChange={set('image')} className={input} placeholder="https://..." /></div>
              <div className="sm:col-span-2"><label className="block text-[13px] font-medium text-ink mb-1.5">Quote *</label><textarea value={form.quote} onChange={set('quote')} required rows={4} className={input} placeholder="Beneficiary quote" /></div>
              <div><label className="block text-[13px] font-medium text-ink mb-1.5">Display order</label><input type="number" value={form.order} onChange={set('order')} className={input} /></div>
              <label className="flex items-center gap-2.5 text-sm text-ink pt-7"><input type="checkbox" checked={!!form.published} onChange={set('published')} className="rounded border-[#ccc2b4]" /> Published on website</label>
            </div>
            <div className="mt-6 flex gap-3 justify-end">
              <button type="button" onClick={close} className="rounded-full px-5 py-2.5 text-sm font-medium text-muted hover:text-ink">Cancel</button>
              <button disabled={saving} className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60">{saving ? 'Saving...' : 'Save testimonial'}</button>
            </div>
          </form>
        </div>
      )}

      <div className="mt-6 grid gap-4">
        {items.length === 0 && <div className="rounded-2xl bg-white p-8 border border-[#e8e0d5] text-muted text-sm">No testimonials in database yet. The website is showing default placeholder stories until you add real ones here.</div>}
        {items.map(t => (
          <div key={t._id} className="bg-white p-5 border border-[#e8e0d5] flex flex-col sm:flex-row gap-4">
            {t.image ? <img src={t.image} alt="" className="h-24 w-24 rounded-lg object-cover bg-cream" /> : <div className="h-24 w-24 rounded-lg bg-cream border border-[#e8e0d5]" />}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold text-primary-dark">{t.name}</p>
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${t.published ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{t.published ? 'Published' : 'Hidden'}</span>
              </div>
              <p className="text-sm text-muted mt-1">{t.programme}{t.location ? ` · ${t.location}` : ''}</p>
              <p className="text-sm text-ink/80 mt-2 line-clamp-2">"{t.quote}"</p>
            </div>
            <div className="flex sm:flex-col gap-2 shrink-0">
              <button onClick={() => openEdit(t)} className="inline-flex items-center gap-2 rounded-lg border border-[#ddd3c6] px-3 py-2 text-sm text-ink hover:bg-cream"><Pencil size={14} /> Edit</button>
              <button onClick={() => remove(t._id)} className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm text-red-700 hover:bg-red-50"><Trash2 size={14} /> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
