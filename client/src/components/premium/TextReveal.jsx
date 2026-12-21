import { motion, useReducedMotion } from 'motion/react'

/**
 * TextReveal - premium masked headline reveal with staggered tokens.
 * modes: "words" (default) | "chars" | "lines"
 * trigger: "inView" (scroll pages) | "mount" (remounted/keyed blocks like hero slides)
 */
export function TextReveal({
  as: Tag = 'span',
  text,
  mode = 'words',
  className = '',
  delay = 0,
  stagger = mode === 'chars' ? 0.018 : 0.055,
  duration = 0.8,
  y = '110%',
  once = true,
  trigger = 'inView',
}) {
  const reduce = useReducedMotion()
  if (reduce || !text) return <Tag className={className}>{text}</Tag>

  const tokens =
    mode === 'chars'
      ? Array.from(text)
      : mode === 'lines'
        ? String(text).split('\n')
        : String(text).split(/(\s+)/)

  const isSpace = (t) => /^\s+$/.test(t)
  const mount = trigger === 'mount'

  return (
    <Tag className={className} aria-label={text}>
      {tokens.map((token, i) => {
        if (isSpace(token)) return <span key={i} aria-hidden="true"> </span>
        return (
          <span
            key={i}
            aria-hidden="true"
            className="inline-block overflow-hidden align-[inherit] [padding-bottom:0.1em] [margin-bottom:-0.1em]"
          >
            <motion.span
              className="inline-block will-change-transform [backface-visibility:hidden]"
              initial={{ y, opacity: 0 }}
              {...(mount
                ? { animate: { y: 0, opacity: 1 } }
                : { whileInView: { y: 0, opacity: 1 }, viewport: { once, amount: 0.6 } })}
              transition={{ duration, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
            >
              {token === ' ' ? '\u00A0' : token}
            </motion.span>
          </span>
        )
      })}
    </Tag>
  )
}

export function LineReveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <span className={`inline-block overflow-hidden align-bottom ${className}`}>
      <motion.span
        className="inline-block"
        initial={{ y: '115%', rotate: 1.5, opacity: 0 }}
        whileInView={{ y: 0, rotate: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  )
}
