export default function AdminSettings() {
  const admin = JSON.parse(localStorage.getItem('cf_admin') || 'null')
  return (
    <div>
      <h1 className="font-heading text-3xl text-primary-dark">Settings</h1>
      <p className="mt-1 text-muted">Administrative account and platform settings.</p>
      <div className="mt-6 grid gap-6 max-w-2xl">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <h2 className="font-heading text-xl text-primary-dark">Signed-in account</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex gap-2"><dt className="text-muted w-20">Name:</dt><dd className="text-ink font-medium">{admin?.name || '—'}</dd></div>
            <div className="flex gap-2"><dt className="text-muted w-20">Email:</dt><dd className="text-ink">{admin?.email || '—'}</dd></div>
            <div className="flex gap-2"><dt className="text-muted w-20">Role:</dt><dd className="text-ink capitalize">{admin?.role || '—'}</dd></div>
          </dl>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <h2 className="font-heading text-xl text-primary-dark">Platform notes</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted list-disc pl-5">
            <li>Configure <code>MONGO_URI</code>, <code>JWT_SECRET</code>, and <code>CLIENT_ORIGIN</code> in <code>server/.env</code>.</li>
            <li>Create the first admin via <code>POST /api/auth/seed</code> (only works when no admin exists).</li>
            <li>Donations require a real payment provider integration before accepting live payments.</li>
            <li>Publish official phone/email/address in site content once confirmed by the foundation.</li>
            <li>Obtain consent before publishing identifiable beneficiary stories or photos.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
