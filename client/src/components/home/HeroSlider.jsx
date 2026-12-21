import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react'
import { Container } from '../common/Ui'
import { HeroJourneyArt } from '../illustrations/AnimatedLines'
import { TextReveal } from '../premium/TextReveal'
import { Magnetic } from '../premium/Magnetic'

const slides = [
  {
    id: 'empowerment',
    eyebrow: 'Cathys Empowerment Foundation',
    title: 'Skills that open real doors for women.',
    description: 'We equip young women with practical training, confidence, and support to build independent livelihoods and stronger communities across Nigeria.',
    image: 'https://images.pexels.com/photos/12672239/pexels-photo-12672239.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1800',
    alt: 'Nigerian woman tailoring confidently at a sewing machine in a training workshop',
    position: 'object-[center_35%]',
    primary: { to: '/programmes', label: 'Explore Our Programmes' },
    secondary: { to: '/get-involved#donate', label: 'Support the Mission' },
  },
  {
    id: 'entrepreneurship',
    eyebrow: 'From learning to livelihood',
    title: 'Turning ambition into sustainable enterprise.',
    description: 'Through entrepreneurship guidance, mentorship, and business readiness, we help women move from potential to purposeful income.',
    image: 'https://images.pexels.com/photos/29640442/pexels-photo-29640442.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1800',
    alt: 'African women collaborating on a business plan with a laptop',
    position: 'object-[center_30%]',
    primary: { to: '/get-involved#apply', label: 'Apply for a Programme' },
    secondary: { to: '/impact', label: 'See Our Impact' },
  },
  {
    id: 'mentorship',
    eyebrow: 'Guidance that lasts',
    title: 'Confidence grows when women are supported.',
    description: 'Our mentorship and leadership programmes create safe spaces for growth, personal development, and the courage to lead.',
    image: 'https://images.pexels.com/photos/34769112/pexels-photo-34769112.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1800',
    alt: 'Women in a supportive mentorship conversation',
    position: 'object-[center_25%]',
    primary: { to: '/about', label: 'Learn About Us' },
    secondary: { to: '/success-stories', label: 'Read Success Stories' },
  },
  {
    id: 'community',
    eyebrow: 'Community-led impact',
    title: 'When one woman rises, a community rises too.',
    description: 'Every programme we deliver is rooted in dignity, compassion, and the belief that empowered women transform families and communities.',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1800',
    alt: 'Confident African woman representing leadership and personal growth',
    position: 'object-[center_28%]',
    primary: { to: '/get-involved#volunteer', label: 'Become a Volunteer' },
    secondary: { to: '/contact', label: 'Partner With Us' },
  },
]

const AUTO_MS = 6500

export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [direction, setDirection] = useState(1)
  const touchStart = useRef(null)
  const reduce = useReducedMotion()
  const total = slides.length

  const goTo = useCallback((next) => {
    setDirection(next > index ? 1 : -1)
    setIndex((next + total) % total)
  }, [index, total])

  const next = useCallback(() => {
    setDirection(1)
    setIndex((i) => (i + 1) % total)
  }, [total])

  const prev = useCallback(() => {
    setDirection(-1)
    setIndex((i) => (i - 1 + total) % total)
  }, [total])

  useEffect(() => {
    if (reduce || paused) return
    const id = window.setInterval(next, AUTO_MS)
    return () => window.clearInterval(id)
  }, [next, paused, reduce])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchStart.current == null) return
    const delta = e.changedTouches[0].clientX - touchStart.current
    if (Math.abs(delta) > 45) { if (delta < 0) next(); else prev() }
    touchStart.current = null
  }

  const slide = slides[index]

  const imageVariants = {
    enter: (dir) => ({ opacity: 0, scale: 1.04, x: dir > 0 ? 30 : -30 }),
    center: { opacity: 1, scale: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, scale: 1.01, x: dir > 0 ? -30 : 30 }),
  }

  // IMPORTANT: keep exit/enter subtle and non-y-shifting to avoid blank/invisible content states.
  const contentWrap = {
    enter: { opacity: 0 },
    center: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
    exit: { opacity: 0, transition: { duration: 0.18 } },
  }
  const item = {
    enter: { opacity: 0, y: 16 },
    center: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, transition: { duration: 0.15 } },
  }

  return (
    <section
      className="relative overflow-hidden bg-[#1a0f24] text-white"
      aria-roledescription="carousel"
      aria-label="Cathys Empowerment Foundation highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false) }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="relative min-h-[640px] sm:min-h-[720px] lg:min-h-[820px]">
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={slide.id}
            className="absolute inset-0"
            custom={direction}
            variants={reduce ? undefined : imageVariants}
            initial={reduce ? false : 'enter'}
            animate="center"
            exit={reduce ? { opacity: 0 } : 'exit'}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className={`h-full w-full object-cover ${slide.position}`}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              decoding="async"
              draggable="false"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#140b1d] via-[#1f112b]/78 to-[#1f112b]/25 sm:via-[#1f112b]/70 sm:to-[#1f112b]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#140b1d]/85 via-[#140b1d]/10 to-[#140b1d]/30" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(197,161,90,0.18),transparent_55%)]" />
          </motion.div>
        </AnimatePresence>

        <Container className="relative z-10 flex min-h-[640px] sm:min-h-[720px] lg:min-h-[820px] flex-col justify-end pb-28 pt-28 sm:pb-24 sm:pt-32 lg:pb-20 lg:pt-36">
          <div className="pointer-events-none absolute right-0 top-10 hidden w-[42%] max-w-[520px] opacity-70 lg:block xl:right-6 xl:top-8">
            <HeroJourneyArt className="h-auto w-full" />
          </div>
          <div className="max-w-3xl min-h-[18rem] sm:min-h-[20rem]">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={slide.id}
                variants={reduce ? undefined : contentWrap}
                initial={reduce ? false : 'enter'}
                animate="center"
                exit={reduce ? { opacity: 0 } : 'exit'}
              >
                <motion.p variants={reduce ? undefined : item} className="inline-flex items-center gap-4 text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.28em] text-gold-light">
                  <span className="h-px w-8 sm:w-10 bg-gold-light/70" aria-hidden="true" />
                  {slide.eyebrow}
                </motion.p>

                <h1 className="mt-6 font-heading text-[clamp(2.2rem,8vw,4.9rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white max-w-4xl text-balance">
                  <TextReveal text={slide.title} mode="words" trigger="mount" stagger={0.05} duration={0.85} y="112%" />
                </h1>

                <motion.p variants={reduce ? undefined : item} className="mt-6 sm:mt-8 max-w-xl text-[16px] sm:text-[19px] leading-relaxed text-cream/82">
                  {slide.description}
                </motion.p>

                <motion.div variants={reduce ? undefined : item} className="mt-9 sm:mt-10 flex flex-wrap items-center gap-4">
                  <Magnetic strength={0.18}>
                    <Link
                      to={slide.primary.to}
                      className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3.5 text-[13px] font-semibold tracking-wide text-primary-dark transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(197,161,90,0.22)]"
                    >
                      {slide.primary.label}
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </Magnetic>
                  <Link
                    to={slide.secondary.to}
                    className="group inline-flex items-center gap-2 px-1 py-3 text-[13px] font-semibold tracking-wide text-cream/90 transition-colors duration-300 hover:text-white"
                  >
                    {slide.secondary.label}
                    <ChevronRight size={16} className="text-gold-light transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Container>

        <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/10 bg-[#140b1d]/35 backdrop-blur-md">
          <Container className="flex items-center justify-between gap-4 py-4 sm:py-5">
            <div className="flex items-center gap-5 sm:gap-8 min-w-0">
              <div className="flex items-baseline gap-1 font-heading text-white/90 shrink-0">
                <span className="text-2xl sm:text-3xl leading-none">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-sm text-white/45">/ {String(total).padStart(2, '0')}</span>
              </div>

              <div className="flex items-center gap-2 sm:gap-3" aria-label="Slide navigation">
                {slides.map((s, i) => {
                  const active = i === index
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      aria-current={active ? 'true' : undefined}
                      className="group relative h-10 flex items-center"
                    >
                      <span className={`block h-[2px] rounded-full transition-all duration-500 ${active ? 'w-10 sm:w-14 bg-gold' : 'w-5 sm:w-7 bg-white/30 group-hover:bg-white/60'}`} />
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/85 transition-all duration-300 hover:border-gold/60 hover:text-gold-light hover:bg-white/5 active:scale-[0.98]"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/85 transition-all duration-300 hover:border-gold/60 hover:text-gold-light hover:bg-white/5 active:scale-[0.98]"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </Container>
          {!reduce && !paused && (
            <div className="h-[2px] w-full bg-white/10" aria-hidden="true">
              <motion.div
                key={`${slide.id}-${index}-${String(paused)}`}
                className="h-full bg-gold/80"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: AUTO_MS / 1000, ease: 'linear' }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
