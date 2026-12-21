import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react'

/**
 * Magnetic - gently pulls children toward the cursor (desktop/fine pointer only).
 * Wrap a button or link. No-op on touch/reduced motion.
 */
export function Magnetic({ children, className = '', strength = 0.25, as = 'div' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.2 })
  const y = useSpring(my, { stiffness: 220, damping: 18, mass: 0.2 })
  const Tag = motion[as] || motion.div

  const fine = typeof window !== 'undefined' && window.matchMedia?.('(pointer:fine)').matches
  if (reduce || !fine) return <Tag className={className}>{children}</Tag>

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    mx.set((e.clientX - (r.left + r.width / 2)) * strength)
    my.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const onLeave = () => { mx.set(0); my.set(0) }

  return (
    <Tag ref={ref} style={{ x, y }} onMouseMove={onMove} onMouseLeave={onLeave} className={className}>
      {children}
    </Tag>
  )
}
