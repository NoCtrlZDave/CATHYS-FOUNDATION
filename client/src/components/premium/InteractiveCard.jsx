import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

/**
 * InteractiveCard - premium hover surface with soft spotlight + lift.
 * Use on cards. Keeps content accessible; effect is decorative.
 */
export function InteractiveCard({ children, className = '', spotlight = true }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 180, damping: 24 })
  const sy = useSpring(my, { stiffness: 180, damping: 24 })
  const bg = useMotionTemplate`radial-gradient(320px circle at ${sx}px ${sy}px, rgba(197,161,90,0.16), transparent 70%)`

  const fine = typeof window !== 'undefined' && window.matchMedia?.('(pointer:fine)').matches
  const active = fine && !reduce

  function onMove(e) {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={active ? onMove : undefined}
      onMouseLeave={active ? () => { mx.set(0); my.set(0) } : undefined}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden ${className}`}
    >
      {active && spotlight && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{ background: bg }}
        />
      )}
      <div className="relative z-[1] h-full">{children}</div>
    </motion.div>
  )
}
