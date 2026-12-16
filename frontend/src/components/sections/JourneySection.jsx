import React, { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { experienceHighlight, timeline } from '../../data/content'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'
import { TRANSITION_EASE } from '../../lib/motion'

const STORY_PALETTES = {
  backend: {
    ink: 'var(--card-blue-ink)',
    soft: 'var(--card-blue-soft)',
    border: 'var(--card-blue-border)',
    dot: 'var(--primary)',
  },
  frontend: {
    ink: 'var(--card-violet-ink)',
    soft: 'var(--card-violet-soft)',
    border: 'var(--card-violet-border)',
    dot: 'var(--card-violet-ink)',
  },
  erp: {
    ink: 'var(--card-emerald-ink)',
    soft: 'var(--card-emerald-soft)',
    border: 'var(--card-emerald-border)',
    dot: 'var(--card-emerald-ink)',
  },
  ai: {
    ink: 'var(--card-coral-ink)',
    soft: 'var(--card-coral-soft)',
    border: 'var(--card-coral-border)',
    dot: 'var(--accent)',
  },
}

const EXPERIENCE_POINT_COLORS = [
  { ink: 'var(--card-blue-ink)', soft: 'var(--card-blue-soft)', border: 'var(--card-blue-border)' },
  { ink: 'var(--card-emerald-ink)', soft: 'var(--card-emerald-soft)', border: 'var(--card-emerald-border)' },
  { ink: 'var(--card-violet-ink)', soft: 'var(--card-violet-soft)', border: 'var(--card-violet-border)' },
  { ink: 'var(--card-coral-ink)', soft: 'var(--card-coral-soft)', border: 'var(--card-coral-border)' },
]

export function JourneySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  )
  const shouldReduceMotion = useReducedMotion()
  const timelineRef = useRef(null)
  const itemRefs = useRef([])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const onChange = (e) => setIsMobile(e.matches)
    setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 68%'],
  })
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.3,
  })

  useEffect(() => {
    const elements = itemRefs.current.filter(Boolean)
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-index'))
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx)
            }
          }
        })
      },
      {
        rootMargin: '-32% 0px -48% 0px',
        threshold: 0.1,
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const activeEntry = timeline[activeIndex] || timeline[0]
  const activePalette = STORY_PALETTES[activeEntry.accentKey] || STORY_PALETTES.backend
  const activeColor = activePalette.ink

  return (
    <Section
      id="my-story"
      eyebrow="My Story"
      eyebrowColor="var(--primary-strong)"
      title="Let's go back in time."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 max-md:gap-5 items-start">
        {/* Left: Sticky Animated Year + About Copy */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 max-md:space-y-4">
          <div
            className="p-6 sm:p-8 max-md:p-4 max-md:rounded-2xl rounded-[22px] border shadow-sm overflow-hidden theme-transition"
            style={{
              backgroundImage: `linear-gradient(155deg, ${activePalette.soft} 0%, var(--surface) 72%)`,
              borderColor: activePalette.border,
            }}
          >
            <span
              className="font-mono text-[11px] uppercase tracking-[0.22em] font-semibold block mb-2"
              style={{ color: activeColor }}
            >
              Timeline Milestone
            </span>

            <div className="h-20 sm:h-24 max-md:h-14 flex items-center overflow-hidden">
              {shouldReduceMotion ? (
                <span
                  className="font-heading text-6xl sm:text-7xl max-md:text-5xl font-extrabold tracking-[-0.04em] tabular-nums"
                  style={{ color: activeColor }}
                >
                  {activeEntry.year}
                </span>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeEntry.year + '-' + activeIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, ease: TRANSITION_EASE }}
                    className="font-heading text-6xl sm:text-7xl max-md:text-5xl font-extrabold tracking-[-0.04em] tabular-nums"
                    style={{ color: activeColor }}
                  >
                    {activeEntry.year}
                  </motion.span>
                </AnimatePresence>
              )}
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.16em] text-text-muted mt-1">
              {activeEntry.period}
            </p>
          </div>

          <Card
            hoverable={false}
            className="p-6 sm:p-8 max-md:p-4 max-md:rounded-2xl space-y-4 max-md:space-y-3"
            style={{
              backgroundImage: 'linear-gradient(155deg, var(--card-violet-soft) 0%, var(--surface) 60%)',
              borderColor: 'var(--card-violet-border)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
              <div>
                <h3
                  className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold"
                  style={{ color: 'var(--card-emerald-ink)' }}
                >
                  Experience
                </h3>
                <p className="font-heading text-lg font-bold text-text mt-1">
                  {experienceHighlight.role}
                </p>
                <p className="text-xs text-text-muted mt-0.5">
                  {experienceHighlight.company}
                </p>
              </div>
              <span
                className="px-3 py-1 rounded-full font-mono text-[11px] font-semibold border"
                style={{
                  backgroundColor: 'var(--card-coral-soft)',
                  borderColor: 'var(--card-coral-border)',
                  color: 'var(--card-coral-ink)',
                }}
              >
                {experienceHighlight.period}
              </span>
            </div>

            <ol className="space-y-2.5 text-sm text-text-muted leading-relaxed">
              {experienceHighlight.points.map((point, i) => {
                const ptColor = EXPERIENCE_POINT_COLORS[i % EXPERIENCE_POINT_COLORS.length]
                return (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="inline-flex items-center justify-center w-5 h-5 rounded-full font-mono text-[11px] font-bold mt-0.5 shrink-0 border"
                      style={{
                        color: ptColor.ink,
                        backgroundColor: ptColor.soft,
                        borderColor: ptColor.border,
                      }}
                    >
                      {i + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                )
              })}
            </ol>
          </Card>
        </div>

        {/* Right: Self-drawing Vertical Timeline with Pop Nodes & Alternating Slide Cards */}
        <div ref={timelineRef} className="lg:col-span-7 relative pl-7 sm:pl-10 max-md:pl-5 overflow-x-clip">
          {/* Track background */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 max-md:left-2 top-3 bottom-3 w-px bg-border"
          />
          {/* Multi-color vertical timeline progress line */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              className="absolute left-3 sm:left-4 max-md:left-2 top-3 bottom-3 w-[2px] -ml-[0.5px] origin-top will-change-transform"
              style={{
                scaleY: lineScaleY,
                background: 'linear-gradient(to bottom, #6B8CFF, #A78BFA, #34D399, #FF8466)',
              }}
            />
          )}

          <div className="space-y-7 max-md:space-y-4">
            {timeline.map((entry, idx) => {
              const isActive = idx === activeIndex
              const palette = STORY_PALETTES[entry.accentKey] || STORY_PALETTES.backend
              const labelColor = palette.ink
              const dotColor = palette.dot
              const slideOffsetX = isMobile ? 0 : idx % 2 === 0 ? -24 : 24
              return (
                <div
                  key={entry.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el
                  }}
                  data-index={idx}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="relative"
                >
                  {/* Pop-in Node Dot */}
                  <motion.span
                    aria-hidden="true"
                    initial={shouldReduceMotion ? undefined : { scale: 0.4, opacity: 0 }}
                    whileInView={shouldReduceMotion ? undefined : { scale: isActive ? 1.25 : 1, opacity: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.35, ease: TRANSITION_EASE }}
                    className={`absolute -left-[22px] sm:-left-[30px] max-md:-left-[18px] top-7 max-md:top-5 w-3.5 h-3.5 max-md:w-3 max-md:h-3 rounded-full border-2 border-bg transition-colors duration-300`}
                    style={{
                      backgroundColor: dotColor,
                      boxShadow: isActive ? `0 0 12px ${dotColor}` : 'none',
                      opacity: isActive ? 1 : 0.72,
                    }}
                  />

                  <motion.div
                    initial={shouldReduceMotion ? undefined : { opacity: 0, x: slideOffsetX }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.48, delay: 0.05, ease: TRANSITION_EASE }}
                    className="will-change-transform"
                  >
                    <Card
                      className="p-6 sm:p-7 max-md:p-3.5 max-md:rounded-2xl transition-all duration-300"
                      style={{
                        backgroundImage: `linear-gradient(155deg, ${palette.soft} 0%, var(--surface) 62%)`,
                        borderColor: palette.border,
                        boxShadow: isActive ? `0 12px 28px -12px ${palette.soft}` : undefined,
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <span
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full border font-mono text-[11px] uppercase tracking-[0.16em] font-semibold"
                          style={{
                            color: labelColor,
                            backgroundColor: palette.soft,
                            borderColor: palette.border,
                          }}
                        >
                          {entry.period}
                        </span>
                        <span className="font-mono text-xs text-text-muted">
                          {entry.organization}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-text mb-2.5">
                        {entry.title}
                      </h3>

                      <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                        {entry.description}
                      </p>
                    </Card>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Section>
  )
}
