import { programmes } from '../../data/siteData'

export default function AdminProgrammes() {
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div><h1 className="font-heading text-3xl text-primary-dark">Programmes</h1><p className="mt-1 text-muted">Manage programme content shown on the website. (CMS editing can be connected to backend in next iteration.)</p></div>
      </div>
      <div className="mt-6 grid gap-4">
        {programmes.map(p => (
          <div key={p.slug} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 flex flex-col sm:flex-row sm:items-center gap-4">
            <img src={p.image} alt="" className="h-20 w-28 rounded-lg object-cover" />
            <div className="flex-1">
              <p className="font-heading text-lg text-primary-dark">{p.title}</p>
              <p className="text-sm text-muted mt-1">{p.summary}</p>
            </div>
            <span className="self-start rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-semibold">{p.status}</span>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">To make programmes fully editable from the dashboard, connect this view to a /api/programmes CRUD endpoint and database model.</p>
    </div>
  )
}
