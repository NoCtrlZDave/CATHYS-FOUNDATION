import { motion, useReducedMotion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

export function StrokePath({ d, delay = 0, duration = 1.8, className = '', ...props }) {
  const reduce = useReducedMotion()
  if (reduce) return <path d={d} className={className} {...props} />
  return (
    <motion.path
      d={d}
      className={className}
      initial={{ pathLength: 0, opacity: 0.2 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration, delay, ease }}
      {...props}
    />
  )
}

export function FadeIn({ children, delay = 0, y = 0, className = '' }) {
  const reduce = useReducedMotion()
  if (reduce) return <g className={className}>{children}</g>
  return (
    <motion.g
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.g>
  )
}

const base = 'fill-none stroke-current'

/* Hero: flowing journey lines representing growth and connection */
export function HeroJourneyArt({ className = '' }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 520 620" className={className} aria-hidden="true" focusable="false">
      <g className="text-gold-light/70" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <StrokePath d="M60 560 C 80 470, 120 430, 170 390 S 260 340, 280 270 S 260 170, 320 120 S 420 90, 450 50" className={base} duration={2.2} />
        <StrokePath d="M95 575 C 130 500, 165 455, 215 420 S 305 360, 330 300 S 320 210, 365 165 S 430 140, 470 110" className={`${base} opacity-60`} delay={0.2} duration={2} />
        <StrokePath d="M30 500 C 70 450, 130 440, 170 400" className={`${base} opacity-50`} delay={0.35} duration={1.4} />
        <StrokePath d="M280 270 C 340 260, 390 280, 430 250" className={`${base} opacity-50`} delay={0.5} duration={1.4} />
        <StrokePath d="M320 120 C 290 90, 250 95, 225 70" className={`${base} opacity-50`} delay={0.7} duration={1.2} />
      </g>
      <g className="text-gold-light/80">
        {[
          [170, 390, 0.6], [280, 270, 0.9], [320, 120, 1.1], [450, 50, 1.3], [430, 250, 1.0], [225, 70, 1.2],
        ].map(([cx, cy, delay], i) => (
          reduce ? (
            <g key={i}><circle cx={cx} cy={cy} r="4" className="fill-current opacity-70" /><circle cx={cx} cy={cy} r="10" className="fill-none stroke-current opacity-30" strokeWidth="1" /></g>
          ) : (
            <motion.g key={i} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay, ease }}>
              <circle cx={cx} cy={cy} r="4" className="fill-current opacity-70" />
              <circle cx={cx} cy={cy} r="10" className="fill-none stroke-current opacity-30" strokeWidth="1" />
            </motion.g>
          )
        ))}
      </g>
      <g className="text-white/25" strokeWidth="1" strokeLinecap="round">
        <StrokePath d="M410 420 C 440 400, 470 405, 490 380 C 505 360, 495 335, 470 330" className={`${base} svg-flow-line`} delay={0.8} duration={1.6} />
        <StrokePath d="M140 180 C 110 160, 90 165, 70 140 C 55 120, 65 95, 90 88" className={`${base} svg-flow-line`} delay={0.9} duration={1.6} />
      </g>
      {!reduce && (
        <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}>
          <circle cx="360" cy="340" r="2.5" className="fill-gold-light/40" />
          <circle cx="120" cy="470" r="2" className="fill-gold-light/30" />
        </motion.g>
      )}
    </svg>
  )
}

/* About: connected growth motif */
export function GrowthConnectionArt({ className = '' }) {
  return (
    <svg viewBox="0 0 420 320" className={className} aria-hidden="true" focusable="false">
      <g className="text-gold/60" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        <StrokePath d="M20 280 C 70 260, 100 220, 140 200 C 190 175, 220 190, 260 150 C 300 110, 320 80, 390 60" className={base} duration={2} />
        <StrokePath d="M140 200 C 130 150, 150 120, 120 90" className={base} delay={0.4} duration={1.2} />
        <StrokePath d="M260 150 C 270 190, 310 200, 340 230" className={base} delay={0.5} duration={1.2} />
        <StrokePath d="M70 265 C 75 230, 60 210, 45 185" className={`${base} opacity-60`} delay={0.6} duration={1} />
      </g>
      <g className="text-primary/35" strokeWidth="1">
        <StrokePath d="M120 90 C 150 70, 180 75, 200 55" className={base} delay={0.7} duration={1} />
        <StrokePath d="M340 230 C 360 210, 385 215, 400 195" className={base} delay={0.8} duration={1} />
      </g>
      <FadeIn delay={0.9}>
        <circle cx="140" cy="200" r="5" className="fill-gold/20 stroke-gold/70" strokeWidth="1" />
        <circle cx="260" cy="150" r="5" className="fill-gold/20 stroke-gold/70" strokeWidth="1" />
        <circle cx="390" cy="60" r="4" className="fill-primary/15 stroke-primary/50" strokeWidth="1" />
        <circle cx="120" cy="90" r="4" className="fill-primary/15 stroke-primary/50" strokeWidth="1" />
        <circle cx="340" cy="230" r="4" className="fill-primary/15 stroke-primary/50" strokeWidth="1" />
      </FadeIn>
    </svg>
  )
}

/* Small program icons (consistent line style) */
export function ProgramIcon({ kind, className = '' }) {
  const common = { strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <g className={`text-gold/70 ${base}`} {...common}>
        {kind === 'vocational' && (
          <>
            <StrokePath d="M14 10 L10 34 C10 36 12 38 14 38 L18 38 C20 38 22 36 22 34 L18 10 Z" duration={1.2} />
            <StrokePath d="M14 10 L18 10" delay={0.2} duration={0.4} />
            <StrokePath d="M28 14 C 34 14, 38 18, 36 24 C 34 30, 28 30, 28 36" delay={0.25} duration={1.1} />
            <StrokePath d="M28 36 L28 40 M26 40 L30 40" delay={0.6} duration={0.5} />
            <StrokePath d="M24 18 C 26 20, 26 22, 24 24" delay={0.5} duration={0.6} />
          </>
        )}
        {kind === 'entrepreneurship' && (
          <>
            <StrokePath d="M10 38 L38 38" duration={0.8} />
            <StrokePath d="M14 38 L14 30 L22 30 L22 38" delay={0.15} duration={0.9} />
            <StrokePath d="M24 38 L24 22 L34 22 L34 38" delay={0.25} duration={1} />
            <StrokePath d="M18 18 C 18 12, 24 8, 30 10 C 36 12, 38 18, 34 22" delay={0.4} duration={1.2} />
            <StrokePath d="M30 10 L30 6 M30 6 L27 9 M30 6 L33 9" delay={0.8} duration={0.6} />
          </>
        )}
        {kind === 'mentorship' && (
          <>
            <StrokePath d="M16 18 C 16 14, 19 12, 22 13 C 25 14, 25 18, 23 20 C 21 22, 17 22, 16 18 Z" duration={1} />
            <StrokePath d="M10 38 C 10 30, 14 26, 20 26 C 24 26, 27 28, 28 32" delay={0.2} duration={1} />
            <StrokePath d="M30 16 C 30 13, 32 11, 34 12 C 36 13, 36 16, 35 17 C 33 19, 31 18, 30 16 Z" delay={0.35} duration={0.9} />
            <StrokePath d="M28 32 C 29 28, 32 26, 36 26 C 40 26, 42 30, 42 36" delay={0.5} duration={1} />
            <StrokePath d="M24 22 L28 20" delay={0.7} duration={0.4} />
          </>
        )}
        {kind === 'digital' && (
          <>
            <StrokePath d="M10 14 L38 14 L38 32 L10 32 Z" duration={1.2} />
            <StrokePath d="M18 38 L30 38 M24 32 L24 38" delay={0.3} duration={0.7} />
            <StrokePath d="M16 20 L20 24 L16 28" delay={0.5} duration={0.7} />
            <StrokePath d="M24 28 L30 28" delay={0.7} duration={0.5} />
          </>
        )}
        {kind === 'lifeskills' && (
          <>
            <StrokePath d="M24 40 C 24 40, 12 32, 12 22 C 12 16, 16 12, 20 12 C 22 12, 24 13, 24 15 C 24 13, 26 12, 28 12 C 32 12, 36 16, 36 22 C 36 32, 24 40, 24 40 Z" duration={1.6} />
            <StrokePath d="M20 24 L23 27 L29 20" delay={0.7} duration={0.7} />
          </>
        )}
        {kind === 'financial' && (
          <>
            <StrokePath d="M12 34 L18 26 L24 30 L34 16" duration={1.2} />
            <StrokePath d="M28 16 L34 16 L34 22" delay={0.4} duration={0.6} />
            <StrokePath d="M14 40 C 20 40, 24 42, 30 40 C 36 38, 38 40, 40 40" delay={0.6} duration={0.9} />
          </>
        )}
        {kind === 'leadership' && (
          <>
            <StrokePath d="M24 40 C 16 40, 11 36, 11 29 C 11 22, 17 17, 24 17 C 31 17, 37 22, 37 29 C 37 36, 32 40, 24 40 Z" duration={1.4} />
            <StrokePath d="M18 22 C 20 19, 22 18, 24 18 C 26 18, 28 19, 30 22" delay={0.2} duration={0.8} />
            <StrokePath d="M24 12 L24 17 M20 13 L24 17 L28 13" delay={0.5} duration={0.8} />
            <StrokePath d="M17 29 L22 33 L31 24" delay={0.7} duration={0.8} />
          </>
        )}
      </g>
    </svg>
  )
}

/* Success stories accent */
export function StoryQuoteAccent({ className = '' }) {
  return (
    <svg viewBox="0 0 220 120" className={className} aria-hidden="true" focusable="false">
      <g className="text-gold/45" strokeWidth="1.1" strokeLinecap="round" fill="none">
        <StrokePath d="M10 90 C 40 85, 60 60, 90 55 C 130 48, 150 65, 190 40" className="stroke-current" duration={1.8} />
        <StrokePath d="M30 105 C 60 98, 80 78, 110 72 C 145 65, 165 75, 210 58" className="stroke-current opacity-60" delay={0.2} duration={1.6} />
      </g>
      <FadeIn delay={0.6}>
        <circle cx="190" cy="40" r="3.5" className="fill-gold/30" />
        <circle cx="90" cy="55" r="2.5" className="fill-gold/25" />
      </FadeIn>
    </svg>
  )
}

/* Footer flowing line */
export function FooterFlow({ className = '' }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={className} aria-hidden="true" focusable="false">
      <g className="text-gold/30" strokeWidth="1" strokeLinecap="round" fill="none">
        <StrokePath d="M0 70 C 120 70, 180 30, 320 40 C 460 50, 520 95, 680 80 C 840 65, 900 20, 1060 35 C 1220 50, 1300 85, 1440 60" className="stroke-current" duration={2.4} />
        <StrokePath d="M0 95 C 140 90, 220 60, 360 68 C 500 76, 580 110, 740 95 C 900 80, 980 50, 1120 62 C 1260 74, 1340 100, 1440 88" className="stroke-current opacity-60" delay={0.25} duration={2.2} />
      </g>
      {!reduce && (
        <motion.circle cx="680" cy="80" r="3" className="fill-gold/40"
          animate={{ cx: [680, 700, 680], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />
      )}
    </svg>
  )
}

