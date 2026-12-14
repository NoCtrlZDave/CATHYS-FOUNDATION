import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Heart, ArrowUpRight } from 'lucide-react'
import { FooterFlow } from '../illustrations/AnimatedLines'
import { org } from '../../data/siteData'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1f112b] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 opacity-70" aria-hidden="true">
        <FooterFlow className="h-full w-full" />
      </div>
      <div className="relative border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-gold-light">Cathys Empowerment Foundation</p>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl leading-tight">Empowering women to build independent futures.</h2>
          </div>
          <Link to="/get-involved#donate" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-[13px] font-semibold tracking-wide text-primary-dark transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5">
            <Heart size={15} /> Support Our Mission
          </Link>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-primary-dark font-heading text-xl">C</span>
            <div className="leading-none">
              <span className="block font-heading text-2xl font-semibold tracking-wide text-white">CATHYS</span>
              <span className="mt-1 block text-[10px] tracking-[0.28em] text-cream/60 uppercase">Empowerment Foundation</span>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-cream/75">{org.intro}</p>
          <div className="mt-6 flex gap-3">
            {['Facebook','Instagram','LinkedIn'].map((l) => (
              <span key={l} aria-label={l} title={`${l} (link to be published)`} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream/70 transition-colors hover:border-gold/50 hover:text-gold-light">
                <span className="text-[11px] font-semibold">{l[0]}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-light">Organisation</h4>
          <ul className="mt-5 space-y-3 text-[15px] text-cream/75">
            {[['/about','About Us'],['/programmes','Our Programmes'],['/impact','Our Impact'],['/success-stories','Success Stories'],['/events','Events & News']].map(([to,l]) => <li key={to}><Link to={to} className="hover:text-white transition-colors">{l}</Link></li>)}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-light">Get Involved</h4>
          <ul className="mt-5 space-y-3 text-[15px] text-cream/75">
            {[['/programmes','Apply for a Programme'],['/get-involved#volunteer','Become a Volunteer'],['/get-involved#donate','Make a Donation'],['/get-involved#partner','Partner With Us'],['/contact','Contact Us']].map(([to,l]) => <li key={to}><Link to={to} className="hover:text-white transition-colors">{l}</Link></li>)}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h4 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-light">Contact</h4>
          <ul className="mt-5 space-y-4 text-[15px] text-cream/75">
            <li className="flex gap-3"><MapPin size={17} className="mt-0.5 shrink-0 text-gold" /><span>Amuvi, Arochukwu, Abia State, Nigeria<br/><span className="text-cream/55">Branch: Umuahia, Abia State</span></span></li>
            <li className="flex gap-3"><Mail size={17} className="mt-0.5 shrink-0 text-gold" /><span>{org.contact.email || 'Contact details to be published by the foundation.'}</span></li>
            <li className="flex gap-3"><Phone size={17} className="mt-0.5 shrink-0 text-gold" /><span>{org.contact.phone || 'Telephone number to be published.'}</span></li>
          </ul>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold-light hover:text-white transition-colors">Send us a message <ArrowUpRight size={15} /></Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-6 text-[13px] text-cream/50 sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} Cathys Empowerment Foundation. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/admin/login" className="hover:text-cream/80 transition-colors">Admin</Link>
            <span>Built with care for community impact.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
