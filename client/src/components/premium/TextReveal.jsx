import { motion, useReducedMotion } from 'motion/react'

/**
 * TextReveal - premium headline reveal.
 * modes: "words" (default) | "chars" | "lines"
 * Use for hero/section headlines. Keep body copy static for readability.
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

  return (
    <Tag className={className} aria-label={text}>
      {tokens.map((token, i) => {
        if (isSpace(token)) return <span key={i} aria-hidden="true"> </span>
        return (
          <span
            key={i}
            aria-hidden="true"
            className="inline-block overflow-hidden align-[inherit] [padding-bottom:0.08em] [margin-bottom:-0.08em]"
          >
            <motion.span
              className="inline-block will-change-transform"
              initial={{ y, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once, amount: 0.6 }}
              transition={{ duration, delay: delay + i * stagger, ease: [0.16, 1, 0.3, 1] }}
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
