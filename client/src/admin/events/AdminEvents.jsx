import { events } from '../../data/siteData'

export default function AdminEvents() {
  return (
    <div>
      <h1 className="font-heading text-3xl text-primary-dark">Events & News</h1>
      <p className="mt-1 text-muted">Manage events and announcements. Current events are loaded from the site content.</p>
      <div className="mt-6 grid gap-4">
        {events.map(e => (
          <div key={e.slug} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 flex flex-col sm:flex-row gap-4">
            <img src={e.image} alt="" className="h-24 w-36 rounded-lg object-cover" />
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-gold">{e.type}</p>
              <p className="font-heading text-xl text-primary-dark mt-1">{e.title}</p>
              <p className="text-sm text-muted mt-1">{new Date(e.date).toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' })} · {e.location}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">Connect to /api/events CRUD endpoints to publish, edit, and remove events from the dashboard.</p>
    </div>
  )
}
