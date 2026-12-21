import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { api } from '../api/client'

const input = 'w-full rounded-lg border border-[#ddd3c6] bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-[#a9a29b] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()
  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post('/auth/login', { email, password })
      localStorage.setItem('cf_token', res.data.token)
      localStorage.setItem('cf_admin', JSON.stringify(res.data.admin))
      toast.success('Welcome back')
      nav('/admin')
    } catch (err) {
      toast.error(err.message || 'Login failed')
    } finally { setLoading(false) }
  }
  return (
    <div className="min-h-screen bg-[#F5EFE5] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-cream font-heading text-2xl">C</div>
          <p className="mt-4 font-heading text-2xl text-primary-dark">CATHYS EMPOWERMENT FOUNDATION</p>
          <p className="mt-1 text-sm text-muted">Administrative Portal</p>
        </div>
        <form onSubmit={submit} className="bg-white p-8 sm:p-10 border border-[#e8e0d5] shadow-[0_8px_30px_rgba(40,37,45,0.04)]">
          <h1 className="font-heading text-3xl text-primary-dark">Sign in</h1>
          <p className="mt-2 text-sm text-muted leading-relaxed">Secure access for authorised foundation personnel.</p>
          <div className="mt-8 space-y-5">
            <div><label className="block text-[13px] font-medium text-ink mb-1.5">Email address</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required className={input} placeholder="admin@cathysfoundation.org" /></div>
            <div><label className="block text-[13px] font-medium text-ink mb-1.5">Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required className={input} placeholder="Enter your password" /></div>
            <button disabled={loading} className="w-full rounded-full bg-primary px-6 py-3.5 text-[13px] font-semibold tracking-wide text-white hover:bg-primary-dark transition-all duration-300 disabled:opacity-60">{loading ? 'Signing in...' : 'Sign in'}</button>
          </div>
        </form>
        <p className="mt-6 text-xs text-muted text-center">Protected area. Unauthorised access is prohibited.</p>
        <p className="mt-4 text-center">
          <Link to="/" className="text-sm text-primary hover:text-primary-dark underline-offset-4 hover:underline transition-colors">
            &larr; Return to website
          </Link>
        </p>
      </div>
    </div>
  )
}
