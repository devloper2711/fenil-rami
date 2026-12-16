import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { TRANSITION_EASE } from '../../lib/motion'

/**
 * Word-by-word mask slide-up reveal for headings.
 * Observes the outer heading container (never clipped word children) and
 * also checks viewport bounds so headings near page bottom or hash targets never stay invisible.
 */
export function RevealHeading({
  as: Tag = 'h2',
  id,
  className = '',
  children,
}) {
  const shouldReduceMotion = useReducedMotion()
  const headingRef = useRef(null)
  const inView = useInView(headingRef, { once: true, amount: 'some' })
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (shouldReduceMotion || inView) {
      setRevealed(true)
      return
    }

    const el = headingRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true)
      return
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true)
          obs.disconnect()
        }
      },
      { rootMargin: '60px 0px', threshold: 0.01 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [inView, shouldReduceMotion])

  if (typeof children !== 'string' || shouldReduceMotion) {
    return (
      <Tag id={id} className={className}>
        {children}
      </Tag>
    )
  }

  const words = children.trim().split(/\s+/)

  return (
    <Tag ref={headingRef} id={id} className={className} aria-label={children}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] mr-[0.26em] last:mr-0"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '45%', opacity: 0 }}
            animate={revealed ? { y: '0%', opacity: 1 } : { y: '45%', opacity: 0 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.04,
              ease: TRANSITION_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
