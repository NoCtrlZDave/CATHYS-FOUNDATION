import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useMotionValue, useReducedMotion } from 'motion/react'

/**
 * CountUp - animates a number when it scrolls into view.
 * Pass the numeric value and an optional prefix/suffix (e.g. value=20 suffix="+").
 */
export function CountUp({ value, suffix = '', prefix = '', duration = 1.8, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const mv = useMotionValue(0)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const unsub = mv.on('change', (v) => setDisplay(Math.round(v)))
    return () => unsub()
  }, [mv])

  useEffect(() => {
    if (!inView) return
    if (reduce) { setDisplay(value); return }
    const controls = animate(mv, value, { duration, ease: [0.16, 1, 0.3, 1] })
    return () => controls.stop()
  }, [inView, value, duration, reduce, mv])

  return (
    <span ref={ref} className={className}>
      {prefix}{display}{suffix}
    </span>
  )
}

/** Parses strings like "20+", "30", "4+" into {num, suffix} for convenience. */
export function StatValue({ value, className = '' }) {
  const raw = String(value).trim()
  const match = raw.match(/^(\d+)(.*)$/)
  if (!match) return <span className={className}>{value}</span>
  return <CountUp value={Number(match[1])} suffix={match[2]} className={className} />
}
