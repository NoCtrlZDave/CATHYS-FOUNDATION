import { Link } from 'react-router-dom'
import { Reveal } from './Motion'
import { TextReveal } from '../premium/TextReveal'
import { StatValue } from '../premium/CountUp'

export function Container({ className = '', children, as: Tag = 'div' }) {
  return <Tag className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</Tag>
}

export function SectionHeading({ eyebrow, title, subtitle, center = false, light = false }) {
  return (
    <Reveal className={`${center ? 'text-center mx-auto' : ''} max-w-3xl`}>
      {eyebrow && <p className={`eyebrow-line mb-4 inline-flex items-center text-[13px] font-semibold uppercase tracking-[0.24em] ${light ? 'text-gold-light' : 'text-gold'}`}>{eyebrow}</p>}
      <h2 className={`font-heading text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.1] ${light ? 'text-white' : 'text-primary-dark'}`}>
        <TextReveal text={title} mode="words" stagger={0.028} />
      </h2>
      {subtitle && <p className={`mt-5 text-base sm:text-lg leading-relaxed ${light ? 'text-cream/85' : 'text-muted'}`}>{subtitle}</p>}
    </Reveal>
  )
}

export function PageHero({ eyebrow, title, subtitle, image, children }) {
  return (
    <section className="grain relative overflow-hidden bg-primary-dark text-white">
      {image && <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-20 scale-[1.02]" loading="eager" />}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a0f24] via-primary-dark/92 to-primary-dark/55" />
      <Container className="relative py-24 sm:py-32 lg:py-36">
        <Reveal>
          {eyebrow && <p className="eyebrow-line mb-5 inline-flex items-center text-[13px] font-semibold uppercase tracking-[0.24em] text-gold-light">{eyebrow}</p>}
          <h1 className="max-w-4xl font-heading text-[clamp(2.4rem,6vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.02em]">
            <TextReveal text={title} mode="words" stagger={0.04} />
          </h1>
          {subtitle && <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-cream/85">{subtitle}</p>}
          {children && <div className="mt-10 flex flex-wrap gap-4">{children}</div>}
        </Reveal>
      </Container>
    </section>
  )
}

export function Btn({ to, href, variant = 'primary', children, className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[13px] font-semibold tracking-wide transition-all duration-300 ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:opacity-60'
  const styles = {
    primary: 'bg-primary text-white hover:bg-primary-dark hover:-translate-y-0.5 shadow-[0_2px_12px_rgba(56,32,82,0.15)]',
    gold: 'bg-gold text-primary-dark hover:bg-gold-light hover:-translate-y-0.5 shadow-[0_2px_12px_rgba(197,161,90,0.25)]',
    outline: 'border border-white/35 text-white hover:bg-white/10 hover:border-white/60',
    outlineDark: 'border border-primary/25 text-primary hover:bg-primary/5 hover:border-primary/40',
    white: 'bg-white text-primary hover:bg-cream hover:-translate-y-0.5',
  }
  const cn = `${base} ${styles[variant] || styles.primary} ${className}`
  if (to) return <Link to={to} className={cn} {...props}>{children}</Link>
  if (href) return <a href={href} className={cn} {...props}>{children}</a>
  return <button className={cn} {...props}>{children}</button>
}

export function StatCard({ value, label, light = false }) {
  return (
    <div className="text-center">
      <p className={`font-heading text-4xl sm:text-5xl font-semibold tracking-tight ${light ? 'text-gold-light' : 'text-primary'}`}>
        <StatValue value={value} />
      </p>
      <p className={`mt-3 text-sm leading-relaxed max-w-[14rem] mx-auto ${light ? 'text-cream/75' : 'text-muted'}`}>{label}</p>
    </div>
  )
}

export function Badge({ children, tone = 'gold' }) {
  const tones = { gold: 'bg-gold/12 text-[#8a6a2f]', green: 'bg-emerald-50 text-emerald-800', purple: 'bg-primary/8 text-primary' }
  return <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide uppercase ${tones[tone]}`}>{children}</span>
}

export function Field({ label, error, children, hint }) {
  return (
    <div>
      {label && <label className="block text-[13px] font-medium text-ink mb-1.5">{label}</label>}
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
      {error && <p className="mt-1.5 text-xs text-red-700">{error.message || error}</p>}
    </div>
  )
}

export const inputClass = 'w-full rounded-none border-0 border-b border-[#d8cfc2] bg-transparent px-0 py-3 text-[15px] text-ink placeholder:text-[#a9a29b] focus:border-primary focus:outline-none focus:ring-0 transition-colors'
export const inputBoxClass = 'w-full rounded-lg border border-[#ddd3c6] bg-white px-4 py-3 text-[15px] text-ink placeholder:text-[#a9a29b] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all'
