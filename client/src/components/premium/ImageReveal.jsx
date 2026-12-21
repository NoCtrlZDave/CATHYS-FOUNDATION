import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

/**
 * ImageReveal - premium image reveal with clip-path curtain + subtle scale settle.
 * Use for key editorial images. Respects reduced motion.
 */
export function ImageReveal({ src, alt, className = '', imgClassName = '', delay = 0, once = true }) {
  const reduce = useReducedMotion()
  if (reduce) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img src={src} alt={alt} className={imgClassName} loading="lazy" />
      </div>
    )
  }
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: 'inset(12% 0 12% 0)', opacity: 0.7 }}
      whileInView={{ clipPath: 'inset(0% 0 0% 0)', opacity: 1 }}
      viewport={{ once, amount: 0.25 }}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.img
        src={src}
        alt={alt}
        className={imgClassName}
        loading="lazy"
        initial={{ scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={{ once, amount: 0.25 }}
        transition={{ duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.div>
  )
}

/**
 * ParallaxImage - very subtle element-relative scroll parallax for editorial images.
 * Keep `strength` small (12-28px) to avoid gimmick/motion discomfort.
 */
export function ParallaxImage({ src, alt, className = '', imgClassName = '', strength = 20 }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength])
  if (reduce) {
    return (
      <div ref={ref} className={`overflow-hidden ${className}`}>
        <img src={src} alt={alt} className={imgClassName} loading="lazy" />
      </div>
    )
  }
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img src={src} alt={alt} className={imgClassName} loading="lazy" style={{ y, scale: 1.06 }} />
    </div>
  )
}
