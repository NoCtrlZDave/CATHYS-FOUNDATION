import { Link, NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu, X, Heart } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Magnetic } from '../premium/Magnetic'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programmes', label: 'Programmes' },
  { to: '/impact', label: 'Our Impact' },
  { to: '/success-stories', label: 'Stories' },
  { to: '/events', label: 'Events' },
  { to: '/get-involved', label: 'Get Involved' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#FBF8F3]/95 backdrop-blur-md shadow-[0_1px_0_rgba(56,32,82,0.06)]' : 'bg-[#FBF8F3]'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 group" aria-label="Cathys Empowerment Foundation home">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-cream font-heading text-xl transition-transform duration-300 group-hover:scale-[1.03]">C</span>
          <div className="leading-none">
            <span className="block font-heading text-[1.35rem] font-semibold tracking-wide text-primary">CATHYS</span>
            <span className="mt-1 block text-[10px] tracking-[0.28em] text-muted uppercase">Empowerment Foundation</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `relative px-3 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 ${isActive ? 'text-primary' : 'text-ink/75 hover:text-primary'}`}>
              {({ isActive }) => (<>{l.label}<span className={`absolute left-3 right-3 -bottom-0.5 h-px bg-gold transition-transform duration-300 origin-left ${isActive ? 'scale-x-100' : 'scale-x-0'}`} /></>)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-5 xl:flex">
          <Magnetic strength={0.12}>
            <Link to="/get-involved#donate" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-[13px] font-semibold tracking-wide text-white !text-white transition-all duration-300 hover:bg-primary-dark hover:-translate-y-0.5 shadow-[0_2px_12px_rgba(56,32,82,0.15)]">
              <Heart size={15} className="text-gold-light" /> <span className="text-white">Support Our Mission</span>
            </Link>
          </Magnetic>
        </div>

        <button className="xl:hidden inline-flex h-10 w-10 items-center justify-center text-primary" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-nav"
            className="xl:hidden overflow-hidden border-t border-[#e8e0d5] bg-[#FBF8F3]"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="flex flex-col px-4 pb-6 pt-2" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.div key={l.to} initial={reduce ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: reduce ? 0 : i * 0.025, duration: 0.35 }}>
                  <NavLink to={l.to} end={l.to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `block py-3 text-[15px] font-medium border-b border-[#eae2d8] ${isActive ? 'text-primary' : 'text-ink/80'}`}>{l.label}</NavLink>
                </motion.div>
              ))}
              <Link to="/get-involved#donate" onClick={() => setOpen(false)} className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white">
                <Heart size={16} className="text-gold-light" /> <span className="text-white">Support Our Mission</span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
