import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion'
import {
  LuArrowUpRight,
  LuArrowRight,
  LuChevronLeft,
  LuChevronRight,
  LuLock,
} from 'react-icons/lu'
import { doorAccentStyles } from '../../data/content'
import { Container } from './Container'
import { Chip } from './Chip'
import { Button } from './Button'
import { RevealHeading } from './RevealHeading'
import { RollingText } from './RollingNumber'
import { Counter } from './Counter'

function formatCounter(index, total) {
  const cur = String(Math.min(Math.max(index + 1, 1), Math.max(total, 1))).padStart(2, '0')
  const max = String(Math.max(total, 1)).padStart(2, '0')
  return `${cur} / ${max}`
}

function ProjectRowCardContent({ project, badgeColor, accent, fromDoor, fromDoorTitle, badgeMotionStyle }) {
  const linkState = fromDoor ? { fromDoor, fromDoorTitle } : undefined

  return (
    <Link
      to={`/projects/${project.slug}`}
      state={linkState}
      className="group flex flex-col justify-between h-full w-full p-6 max-md:p-3.5 rounded-[22px] max-md:rounded-2xl bg-surface border border-border hover:border-[var(--primary-border)] transition-all duration-200 hover:-translate-y-1 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-none text-left min-w-0"
    >
      <div>
        {/* Mini preview header (shows real cover screenshot if present, or crisp badge header) */}
        <div className="mb-5 max-md:mb-3 rounded-2xl max-md:rounded-xl bg-surface-2 border border-border overflow-hidden transition-colors duration-200 group-hover:border-[var(--primary-border)]">
          {project.screenshot ? (
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src={project.screenshot}
                srcSet={
                  project.screenshot.endsWith('.webp')
                    ? `${project.screenshot.replace('.webp', '-mobile.webp')} 720w, ${project.screenshot} 1440w`
                    : undefined
                }
                sizes="(max-width: 767px) 78vw, 400px"
                width={720}
                height={450}
                alt={`${project.title} preview`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ) : (
            <div className="p-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-text-muted/30" />
                  <span className="w-2 h-2 rounded-full bg-text-muted/30" />
                  <span className="w-2 h-2 rounded-full bg-text-muted/30" />
                </div>
                <motion.span
                  style={badgeMotionStyle}
                  className="font-mono text-[10px] uppercase tracking-widest text-text-muted truncate will-change-transform"
                >
                  {project.doors?.join(' · ')}
                </motion.span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <motion.div
                  style={badgeMotionStyle}
                  className="w-11 h-11 rounded-xl border flex items-center justify-center font-heading font-extrabold text-sm group-hover:scale-105 transition-transform will-change-transform"
                  aria-hidden="true"
                >
                  <span
                    className="w-full h-full rounded-xl flex items-center justify-center"
                    style={{
                      backgroundColor: accent.tintVar,
                      borderColor: accent.borderVar,
                      color: badgeColor,
                    }}
                  >
                    {project.initial}
                  </span>
                </motion.div>
                {project.badge ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface border border-[var(--accent-border)] text-[10px] font-mono uppercase tracking-wider font-semibold text-text">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} aria-hidden="true" />
                    {project.badge}
                  </span>
                ) : project.privacyNote ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-text-muted">
                    <LuLock className="w-3 h-3" style={{ color: badgeColor }} aria-hidden="true" />
                    Case Study
                  </span>
                ) : (
                  <span
                    className="text-[10px] font-mono uppercase tracking-wider font-semibold"
                    style={{ color: badgeColor }}
                  >
                    Case Study
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Role + Title + Impact */}
        <p
          className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold mb-1.5"
          style={{ color: badgeColor }}
        >
          {project.role}
        </p>
        <h3 className="font-heading text-xl font-bold text-text group-hover:text-[var(--primary-strong)] transition-colors mb-2.5 line-clamp-2">
          {project.title}
        </h3>
        <p className="text-sm text-text-muted leading-relaxed mb-5 line-clamp-3">
          {project.oneLiner}
        </p>
      </div>

      <div>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.slice(0, 4).map((tech) => (
            <Chip key={tech} size="sm">
              {tech}
            </Chip>
          ))}
          {project.stack.length > 4 && (
            <span className="font-mono text-[11px] text-text-muted px-1.5 py-1">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        <div className="pt-4 border-t border-border flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold"
            style={{ color: badgeColor }}
          >
            <span>Read case study</span>
            <LuArrowUpRight
              className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              aria-hidden="true"
            />
          </span>

          {project.contributions?.length > 0 && (
            <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-surface-2 border border-border text-text-muted tabular-nums">
              {project.contributions.length} deliverables
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

function ViewAllProjectsCard({ totalCount, className = '' }) {
  return (
    <Link
      to="/projects"
      className={`group flex flex-col items-center justify-center text-center h-full w-full p-8 rounded-[22px] bg-[var(--cream)] border border-[var(--cream-border)] hover:border-[var(--primary-border)] transition-all duration-200 hover:-translate-y-1 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] ${className}`}
    >
      <div
        className="w-14 h-14 rounded-2xl border flex items-center justify-center mb-5 group-hover:scale-105 transition-transform"
        style={{
          backgroundColor: 'var(--primary-soft)',
          borderColor: 'var(--primary-border)',
          color: 'var(--primary-strong)',
        }}
      >
        <LuArrowRight className="w-6 h-6" aria-hidden="true" />
      </div>
      <p
        className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold mb-2"
        style={{ color: 'var(--primary-strong)' }}
      >
        Full Directory
      </p>
      <h3 className="font-heading text-2xl font-bold text-text mb-2">
        View all projects (<Counter target={totalCount} duration={1300} />)
      </h3>
      <p className="text-sm text-text-muted max-w-[240px] leading-relaxed mb-6">
        Search and filter every project across Backend, Frontend, ERP, and AI rooms.
      </p>
      <span
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold"
        style={{
          backgroundColor: 'var(--primary)',
          color: 'var(--primary-text)',
        }}
      >
        Explore catalog <LuArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
    </Link>
  )
}

function PinnedDesktopCard({
  project,
  index,
  smoothProgress,
  targetProgress,
  isActive,
  fromDoor,
  fromDoorTitle,
  onFocusCard,
}) {
  const accent = doorAccentStyles[project.accentKey] || doorAccentStyles.backend
  const badgeColor =
    project.accentKey === 'erp' ? 'var(--primary-strong)' : accent.inkVar || accent.cssVar

  // Smooth scale, opacity, and subtle parallax relative to the card's focus window
  const distance = useTransform(smoothProgress, (p) => Math.abs(p - targetProgress))
  const scale = useTransform(distance, [0, 0.22, 0.5], [1.03, 0.93, 0.93])
  const opacity = useTransform(distance, [0, 0.22, 0.5], [1, 0.68, 0.68])
  const parallaxX = useTransform(smoothProgress, (p) => {
    const delta = Math.max(-0.35, Math.min(0.35, p - targetProgress))
    return delta * -32
  })

  return (
    <motion.article
      style={{
        scale,
        opacity,
        boxShadow: isActive
          ? '0 0 0 1px var(--primary), 0 18px 38px -12px rgba(37, 83, 230, 0.24)'
          : undefined,
      }}
      onFocus={() => onFocusCard(index)}
      className="shrink-0 w-[370px] xl:w-[400px] h-[456px] rounded-[22px] will-change-transform transition-shadow duration-300"
    >
      <ProjectRowCardContent
        project={project}
        badgeColor={badgeColor}
        accent={accent}
        fromDoor={fromDoor}
        fromDoorTitle={fromDoorTitle}
        badgeMotionStyle={{ x: parallaxX }}
      />
    </motion.article>
  )
}

export function ProjectHorizontalRow({
  id,
  eyebrow,
  eyebrowColor = 'var(--primary-strong)',
  title,
  description,
  projects = [],
  headerAction = null,
  showViewAllCard = true,
  mobileLayout = 'swipe',
  fromDoor = null,
  fromDoorTitle = null,
}) {
  const shouldReduceMotion = useReducedMotion()
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  )
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const mqMobile = window.matchMedia('(max-width: 767px)')
    const update = () => setIsDesktop(mq.matches)
    const updateMobile = () => setIsMobileViewport(mqMobile.matches)
    update()
    updateMobile()
    mq.addEventListener('change', update)
    mqMobile.addEventListener('change', updateMobile)
    return () => {
      mq.removeEventListener('change', update)
      mqMobile.removeEventListener('change', updateMobile)
    }
  }, [])

  const isPinnedMode = isDesktop && !shouldReduceMotion && projects.length > 3

  // Door pages on mobile (<= 767px): 2-column grid for small cards, full width for featured cards
  if (isMobileViewport && mobileLayout === 'grid') {
    return (
      <section id={id} aria-labelledby={`${id}-heading`} className="py-10 relative">
        <Container>
          {(eyebrow || title || description) && (
            <div className="mb-6 flex flex-col gap-3">
              <div>
                {eyebrow && (
                  <p
                    className="font-mono text-[11px] uppercase tracking-[0.22em] mb-2 font-semibold"
                    style={{ color: eyebrowColor }}
                  >
                    {eyebrow}
                  </p>
                )}
                {title && (
                  <RevealHeading
                    as="h2"
                    id={`${id}-heading`}
                    className="font-heading text-2xl font-bold tracking-[-0.03em] text-text leading-[1.15]"
                  >
                    {title}
                  </RevealHeading>
                )}
              </div>
              {headerAction && <div className="shrink-0">{headerAction}</div>}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            {projects.map((project) => {
              const accent = doorAccentStyles[project.accentKey] || doorAccentStyles.backend
              const badgeColor =
                project.accentKey === 'erp'
                  ? 'var(--primary-strong)'
                  : accent.inkVar || accent.cssVar
              return (
                <article
                  key={project.slug}
                  className={project.featured ? 'col-span-2 min-w-0' : 'col-span-1 min-w-0'}
                >
                  <ProjectRowCardContent
                    project={project}
                    badgeColor={badgeColor}
                    accent={accent}
                    fromDoor={fromDoor}
                    fromDoorTitle={fromDoorTitle}
                  />
                </article>
              )
            })}
          </div>
        </Container>
      </section>
    )
  }

  // Static row when <= 3 projects (e.g. AI & Automation door has 2 projects)
  if (projects.length <= 3) {
    return (
      <section id={id} aria-labelledby={`${id}-heading`} className="py-16 md:py-24 relative">
        <Container>
          {(eyebrow || title || description) && (
            <div className="mb-10 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                {eyebrow && (
                  <p
                    className="font-mono text-[11px] uppercase tracking-[0.22em] mb-3 font-semibold"
                    style={{ color: eyebrowColor }}
                  >
                    {eyebrow}
                  </p>
                )}
                {title && (
                  <RevealHeading
                    as="h2"
                    id={`${id}-heading`}
                    className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-text leading-[1.1]"
                  >
                    {title}
                  </RevealHeading>
                )}
                {description && (
                  <p className="mt-3 text-base sm:text-lg text-text-muted leading-relaxed">
                    {description}
                  </p>
                )}
              </div>
              {headerAction && <div className="shrink-0">{headerAction}</div>}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => {
              const accent = doorAccentStyles[project.accentKey] || doorAccentStyles.backend
              const badgeColor =
                project.accentKey === 'erp'
                  ? 'var(--primary-strong)'
                  : accent.inkVar || accent.cssVar
              return (
                <article key={project.slug} className="min-h-[390px]">
                  <ProjectRowCardContent
                    project={project}
                    badgeColor={badgeColor}
                    accent={accent}
                    fromDoor={fromDoor}
                    fromDoorTitle={fromDoorTitle}
                  />
                </article>
              )
            })}
          </div>
        </Container>
      </section>
    )
  }

  return isPinnedMode ? (
    <DesktopPinnedHorizontalRow
      id={id}
      eyebrow={eyebrow}
      eyebrowColor={eyebrowColor}
      title={title}
      description={description}
      projects={projects}
      headerAction={headerAction}
      showViewAllCard={showViewAllCard}
      fromDoor={fromDoor}
      fromDoorTitle={fromDoorTitle}
    />
  ) : (
    <MobileSwipeHorizontalRow
      id={id}
      eyebrow={eyebrow}
      eyebrowColor={eyebrowColor}
      title={title}
      description={description}
      projects={projects}
      headerAction={headerAction}
      showViewAllCard={showViewAllCard}
      fromDoor={fromDoor}
      fromDoorTitle={fromDoorTitle}
    />
  )
}

function DesktopPinnedHorizontalRow({
  id,
  eyebrow,
  eyebrowColor,
  title,
  description,
  projects,
  headerAction,
  showViewAllCard,
  fromDoor,
  fromDoorTitle,
}) {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const headerMeasureRef = useRef(null)

  const [metrics, setMetrics] = useState({
    leftPad: 32,
    maxTranslate: 1600,
    sectionHeight: 2200,
    cardTargets: projects.map((_, idx) => idx / Math.max(1, projects.length - 1)),
  })
  const [activeIndex, setActiveIndex] = useState(0)

  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return

    const vw = window.innerWidth
    const vh = window.innerHeight
    const stickyHeight = Math.max(540, vh - 72)

    const containerLeft = headerMeasureRef.current
      ? headerMeasureRef.current.getBoundingClientRect().left
      : Math.max(32, (vw - 1200) / 2 + 32)

    const leftPad = Math.max(24, Math.round(containerLeft))
    const cardEl = track.querySelector('article')
    const cardWidth = cardEl ? cardEl.offsetWidth : 385
    const gap = 24
    const totalCardsInTrack = projects.length + (showViewAllCard ? 1 : 0)
    const totalTrackWidth =
      leftPad * 2 + totalCardsInTrack * cardWidth + Math.max(0, totalCardsInTrack - 1) * gap

    const maxTranslate = Math.max(0, totalTrackWidth - vw)
    const sectionHeight = maxTranslate + stickyHeight

    // Compute ideal scroll progress [0..1] for each project card
    const cardTargets = projects.map((_, idx) => {
      if (maxTranslate <= 0) return 0
      const cardLeft = leftPad + idx * (cardWidth + gap)
      const cardCenter = cardLeft + cardWidth / 2
      // Blend target viewport alignment from left-aligned first card to centered middle cards
      const idealViewportX =
        idx === 0 ? leftPad + cardWidth / 2 : vw / 2
      const desiredTranslate = Math.max(0, Math.min(maxTranslate, cardCenter - idealViewportX))
      return desiredTranslate / maxTranslate
    })

    setMetrics({
      leftPad,
      maxTranslate,
      sectionHeight,
      cardTargets,
    })
  }, [projects, showViewAllCard])

  useEffect(() => {
    measure()
    const observer = new window.ResizeObserver(measure)
    if (trackRef.current) observer.observe(trackRef.current)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 72px', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 135,
    damping: 24,
    mass: 0.35,
  })

  const x = useTransform(smoothProgress, [0, 1], [0, -metrics.maxTranslate])

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (!metrics.cardTargets.length) return
    let bestIdx = 0
    let bestDist = Infinity
    for (let i = 0; i < metrics.cardTargets.length; i++) {
      const dist = Math.abs(latest - metrics.cardTargets[i])
      if (dist < bestDist) {
        bestDist = dist
        bestIdx = i
      }
    }
    setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx))
  })

  const scrollToCardIndex = useCallback(
    (targetIdx) => {
      const section = sectionRef.current
      if (!section) return
      const clampedIdx = Math.max(0, Math.min(projects.length - 1, targetIdx))
      const sectionTop = section.getBoundingClientRect().top + window.scrollY - 72
      const targetProg = metrics.cardTargets[clampedIdx] ?? 0
      const targetScrollY = sectionTop + targetProg * metrics.maxTranslate

      if (window.__lenisInstance) {
        window.__lenisInstance.scrollTo(targetScrollY, { duration: 0.85 })
      } else {
        window.scrollTo({ top: targetScrollY, behavior: 'smooth' })
      }
    },
    [metrics, projects.length]
  )

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-heading`}
      style={{ height: `${metrics.sectionHeight}px` }}
      className="relative"
    >
      <div className="sticky top-[72px] h-[calc(100vh-72px)] min-h-[560px] flex flex-col justify-between overflow-hidden py-6 lg:py-8">
        {/* Top Header + Progress Controls */}
        <Container className="shrink-0">
          <div ref={headerMeasureRef} className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              {eyebrow && (
                <p
                  className="font-mono text-[11px] uppercase tracking-[0.22em] mb-2 font-semibold"
                  style={{ color: eyebrowColor }}
                >
                  {eyebrow}
                </p>
              )}
              {title && (
                <RevealHeading
                  as="h2"
                  id={`${id}-heading`}
                  className="font-heading text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-text leading-[1.1]"
                >
                  {title}
                </RevealHeading>
              )}
              {description && (
                <p className="mt-2 text-sm lg:text-base text-text-muted leading-relaxed">
                  {description}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {headerAction}

              {/* Progress Counter (rolling digits) & Prev/Next Arrows */}
              <div className="flex items-center gap-2 pl-2 border-l border-border">
                <RollingText
                  value={formatCounter(activeIndex, projects.length)}
                  className="font-mono text-xs font-semibold text-text mr-1"
                />

                <button
                  type="button"
                  onClick={() => scrollToCardIndex(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className="w-10 h-10 rounded-full bg-surface border border-border hover:border-[var(--primary-border)] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center text-text transition-colors"
                >
                  <LuChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToCardIndex(activeIndex + 1)}
                  disabled={activeIndex >= projects.length - 1}
                  aria-label="Next project"
                  className="w-10 h-10 rounded-full bg-surface border border-border hover:border-[var(--primary-border)] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center text-text transition-colors"
                >
                  <LuChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Thin Teal Progress Track */}
          <div className="mt-4 h-[2px] w-full rounded-full bg-border overflow-hidden">
            <motion.div
              className="h-full w-full origin-left"
              style={{
                scaleX: smoothProgress,
                backgroundColor: 'var(--primary)',
              }}
            />
          </div>
        </Container>

        {/* Vertically Centered Horizontal Track */}
        <div className="flex-1 flex items-center overflow-hidden">
          <motion.div
            ref={trackRef}
            style={{
              x,
              paddingLeft: `${metrics.leftPad}px`,
              paddingRight: `${metrics.leftPad}px`,
            }}
            className="flex flex-nowrap items-stretch gap-6 will-change-transform"
          >
            {projects.map((project, idx) => (
              <PinnedDesktopCard
                key={project.slug}
                project={project}
                index={idx}
                smoothProgress={smoothProgress}
                targetProgress={metrics.cardTargets[idx] ?? 0}
                isActive={idx === activeIndex}
                fromDoor={fromDoor}
                fromDoorTitle={fromDoorTitle}
                onFocusCard={scrollToCardIndex}
              />
            ))}

            {showViewAllCard && (
              <div className="shrink-0 w-[370px] xl:w-[400px] h-[456px]">
                <ViewAllProjectsCard totalCount={projects.length} />
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function MobileSwipeHorizontalRow({
  id,
  eyebrow,
  eyebrowColor,
  title,
  description,
  projects,
  headerAction,
  showViewAllCard,
  fromDoor,
  fromDoorTitle,
}) {
  const scrollerRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const handleScroll = useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const cards = scroller.querySelectorAll('[data-swipe-card]')
    if (!cards.length) return
    const center = scroller.scrollLeft + scroller.clientWidth / 2
    let closestIdx = 0
    let minDist = Infinity
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2
      const dist = Math.abs(cardCenter - center)
      if (dist < minDist) {
        minDist = dist
        closestIdx = idx
      }
    })
    setActiveIndex(Math.min(closestIdx, projects.length - 1))
  }, [projects.length])

  const scrollToDot = (idx) => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const cards = scroller.querySelectorAll('[data-swipe-card]')
    const target = cards[idx]
    if (target) {
      scroller.scrollTo({
        left: target.offsetLeft - 16,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="py-16 md:py-24 relative">
      <Container>
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            {eyebrow && (
              <p
                className="font-mono text-[11px] uppercase tracking-[0.22em] mb-2 font-semibold"
                style={{ color: eyebrowColor }}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <RevealHeading
                as="h2"
                id={`${id}-heading`}
                className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-text leading-[1.1]"
              >
                {title}
              </RevealHeading>
            )}
            {description && (
              <p className="mt-3 text-base text-text-muted leading-relaxed">
                {description}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <RollingText
              value={formatCounter(activeIndex, projects.length)}
              className="font-mono text-xs font-semibold text-text"
            />
            {headerAction}
          </div>
        </div>
      </Container>

      {/* Native Horizontal Swipe Row */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto snap-x snap-mandatory gap-6 px-4 sm:px-6 lg:px-8 pb-4 no-scrollbar"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {projects.map((project) => {
          const accent = doorAccentStyles[project.accentKey] || doorAccentStyles.backend
          const badgeColor =
            project.accentKey === 'erp'
              ? 'var(--primary-strong)'
              : accent.inkVar || accent.cssVar
          return (
            <article
              key={project.slug}
              data-swipe-card
              className="snap-center shrink-0 w-[78vw] sm:w-[70vw] md:w-[400px] min-h-[395px] max-md:min-h-[320px]"
            >
              <ProjectRowCardContent
                project={project}
                badgeColor={badgeColor}
                accent={accent}
                fromDoor={fromDoor}
                fromDoorTitle={fromDoorTitle}
              />
            </article>
          )
        })}

        {showViewAllCard && (
          <div
            data-swipe-card
            className="snap-center shrink-0 w-[78vw] sm:w-[70vw] md:w-[400px] min-h-[395px] max-md:min-h-[320px]"
          >
            <ViewAllProjectsCard totalCount={projects.length} />
          </div>
        )}
      </div>

      {/* Dot Indicators */}
      <Container>
        <div className="mt-4 flex items-center justify-center gap-1" role="group" aria-label="Project slides">
          {projects.map((proj, idx) => {
            const active = idx === activeIndex
            return (
              <button
                key={proj.slug}
                type="button"
                onClick={() => scrollToDot(idx)}
                aria-label={`Show project ${idx + 1}: ${proj.shortTitle || proj.title}`}
                aria-current={active ? 'true' : undefined}
                className="min-w-[28px] min-h-[40px] flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2 rounded-full transition-all duration-200 ${
                    active ? 'w-6 bg-[var(--primary)]' : 'w-2 bg-border-strong'
                  }`}
                />
              </button>
            )
          })}
        </div>

        <div className="mt-6 flex justify-center sm:hidden">
          <Button
            to="/projects"
            variant="secondary"
            size="sm"
            rightIcon={<LuArrowRight className="w-4 h-4" aria-hidden="true" />}
          >
            View all projects ({projects.length})
          </Button>
        </div>
      </Container>
    </section>
  )
}
