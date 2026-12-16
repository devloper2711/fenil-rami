import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { LuFileDown, LuArrowDown, LuArrowRight } from 'react-icons/lu'
import { profile } from '../../data/content'
import { useIntro } from '../../context/IntroContext'
import { useTheme } from '../../context/ThemeContext'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import { PillSlider } from '../ui/PillSlider'
import { ContactIconRow } from '../ui/ContactIconRow'
import { DeveloperDeskFallback } from '../hero/DeveloperDeskFallback'
import { SkillsBookModal } from '../hero/SkillsBookModal'
import { scrollToSection } from '../layout/Layout'
import { TRANSITION_EASE } from '../../lib/motion'

const LazyDeveloperDesk3D = lazy(() => import('../hero/DeveloperDesk3D'))

const HERO_MONO_STACK = ['Python', 'Django', 'React', 'REST APIs', 'PostgreSQL']

function detectDesktop3DCapable() {
  if (typeof window === 'undefined') return false
  if (window.innerWidth < 768) return false

  // Respect save-data or very low-power hardware
  const nav = window.navigator
  if (nav?.connection?.saveData) return false
  if (typeof nav?.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) return false
  if (typeof nav?.deviceMemory === 'number' && nav.deviceMemory <= 2) return false

  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('experimental-webgl')
    return Boolean(gl && window.WebGLRenderingContext)
  } catch {
    return false
  }
}

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion()
  const { introDone } = useIntro()
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const sectionRef = useRef(null)
  const dollyTimeoutRef = useRef(null)

  const [roleIndex, setRoleIndex] = useState(0)
  const [hasPainted, setHasPainted] = useState(false)
  const [canRender3D, setCanRender3D] = useState(false)
  const [isInView, setIsInView] = useState(true)
  const [isTabVisible, setIsTabVisible] = useState(true)

  const [lampOn, setLampOn] = useState(isDark)
  const [skillsOpen, setSkillsOpen] = useState(false)
  const [dollyActive, setDollyActive] = useState(false)
  const [steamBurstCount, setSteamBurstCount] = useState(0)
  const [hoverLabel, setHoverLabel] = useState(null)

  // Re-sync lamp default whenever theme switches cleanly
  useEffect(() => {
    setLampOn(theme === 'dark')
  }, [theme])

  // Defer heavy 3D chunk mounting until after first paint + detect capabilities on resize
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setHasPainted(true)
      setCanRender3D(detectDesktop3DCapable())
    })

    const handleResize = () => {
      setCanRender3D(detectDesktop3DCapable())
    }

    window.addEventListener('resize', handleResize, { passive: true })
    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Pause 3D rendering when hero is off-screen or browser tab is hidden
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsInView(entries[0].isIntersecting)
        }
      },
      { threshold: 0.05 }
    )
    observer.observe(el)

    const handleVisibility = () => {
      setIsTabVisible(!document.hidden)
    }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  // Clean up pending timers on unmount
  useEffect(() => {
    return () => {
      if (dollyTimeoutRef.current) clearTimeout(dollyTimeoutRef.current)
    }
  }, [])

  // Role rotation starts only after the intro completes
  useEffect(() => {
    if (!introDone || shouldReduceMotion || !profile.roles || profile.roles.length <= 1) return
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [introDone, shouldReduceMotion])

  // Scroll parallax/scale/fade on desk scene as visitor scrolls past hero
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const { scrollY } = useScroll()
  const glowY = useTransform(scrollY, [0, 500], [0, 48])
  const deskScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const deskY = useTransform(scrollYProgress, [0, 1], [0, 52])
  const deskOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2])

  const currentRole = profile.roles?.[roleIndex] || 'Python Backend Developer'
  const longestRole = (profile.roles || [currentRole]).reduce(
    (longest, role) => (role.length > longest.length ? role : longest),
    ''
  )

  const handleLaptopClick = () => {
    scrollToSection('projects')
  }

  const handleSkillsClick = () => {
    setSkillsOpen(true)
  }

  const handleLampToggle = () => {
    setLampOn((prev) => !prev)
  }

  const handleMugClick = () => {
    setSteamBurstCount((prev) => prev + 1)
  }

  const handleSlideStartComplete = () => {
    if (shouldReduceMotion) {
      scrollToSection('doors')
      return
    }
    setDollyActive(true)
    if (dollyTimeoutRef.current) clearTimeout(dollyTimeoutRef.current)
    dollyTimeoutRef.current = setTimeout(() => {
      setDollyActive(false)
      scrollToSection('doors')
    }, 520)
  }

  const use3DDesk = hasPainted && canRender3D && !shouldReduceMotion
  const scenePaused = !isInView || !isTabVisible || skillsOpen
  const isMobileViewport =
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  const MotionDiv = shouldReduceMotion || isMobileViewport ? 'div' : motion.div

  const sceneProps = {
    isDark,
    lampOn,
    introDone,
    dollyActive,
    steamBurstCount,
    reducedMotion: Boolean(shouldReduceMotion),
    onClickLaptop: handleLaptopClick,
    onClickSkills: handleSkillsClick,
    onClickLamp: handleLampToggle,
    onClickMug: handleMugClick,
    onHoverChange: setHoverLabel,
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Introduction"
      className="relative min-h-[calc(100vh-72px)] max-md:min-h-[calc(100dvh-64px)] flex flex-col justify-between pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-14 max-md:pt-4 max-md:pb-6 overflow-x-clip overflow-y-visible"
    >
      {/* Subtle faint dot-grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 hero-dot-grid opacity-55 dark:opacity-35 max-md:opacity-30"
      />

      {/* Slow drifting soft blue/neutral glow (desktop only) */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: glowY }}
        className="hidden md:block pointer-events-none absolute -top-20 inset-x-0 mx-auto max-w-4xl h-[440px] -z-10 will-change-transform"
      >
        <div
          className="w-full h-full rounded-full blur-[120px] opacity-65 dark:opacity-40 hero-glow-drift"
          style={{
            background:
              'radial-gradient(circle, var(--primary-soft) 0%, var(--cream) 55%, transparent 80%)',
          }}
        />
      </motion.div>

      <Container className="relative flex-1 flex flex-col justify-center">
        <div className="relative flex flex-col lg:flex-row lg:items-center lg:min-h-[540px]">
          {/* Left Column: Text & Controls (~44% on desktop, above gradient mask) */}
          <MotionDiv
            initial={shouldReduceMotion || isMobileViewport ? undefined : { opacity: 0, x: -28 }}
            animate={
              shouldReduceMotion || isMobileViewport
                ? undefined
                : introDone
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -28 }
            }
            transition={
              shouldReduceMotion || isMobileViewport
                ? undefined
                : { duration: 0.65, delay: 0.25, ease: TRANSITION_EASE }
            }
            className="relative z-20 w-full lg:w-[46%] xl:w-[44%] flex flex-col items-start text-left"
          >
            {/* Small top tag with blue dot + recruiter status pill */}
            <div className="mb-5 max-md:mb-3 flex flex-wrap items-center gap-2.5 max-md:gap-2">
              <span
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border font-mono text-[11px] uppercase tracking-[0.2em] font-semibold"
                style={{
                  backgroundColor: 'var(--primary-soft)',
                  borderColor: 'var(--primary-border)',
                  color: 'var(--primary-strong)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: 'var(--primary-bright)' }}
                  aria-hidden="true"
                />
                {profile.topTag}
              </span>

              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border font-mono text-[11px] font-medium"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent-border)',
                  color: 'var(--accent-strong)',
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                  aria-hidden="true"
                />
                {profile.recruiterBadge}
              </span>
            </div>

            {/* Headline: "Hi, I'm Fenil." + "I am a" + tilted role tag */}
            <div className="w-full mb-5 max-md:mb-3.5">
              <h1 className="font-heading font-extrabold tracking-[-0.035em] text-text leading-[1.04] max-md:text-[clamp(26px,8vw,34px)] max-md:leading-[1.08]">
                <span className="block mb-3 max-md:mb-2">{profile.greeting}</span>
                <span className="flex flex-wrap items-center gap-x-4 gap-y-4 max-md:gap-x-2.5 max-md:gap-y-2.5">
                  <span className="text-text-muted font-bold">{profile.rolePrefix}</span>

                  {/* Slightly tilted notebook-style role tag (settled on real role text) */}
                  <span className="relative inline-block max-w-full rotate-[-1.5deg] hover:rotate-0 transition-transform duration-300">
                    <span className="relative z-10 inline-grid max-w-full items-center pl-4 pr-5 sm:pl-5 sm:pr-6 py-3 sm:py-3.5 rounded-2xl bg-surface border border-border-strong shadow-md overflow-hidden theme-transition">
                      {/* Ruled teal hairline */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-2 h-px opacity-35"
                        style={{ backgroundColor: 'var(--primary-bright)' }}
                      />
                      {/* Small corner accent dot */}
                      <span
                        aria-hidden="true"
                        className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full opacity-75"
                        style={{ backgroundColor: 'var(--accent)' }}
                      />
                      <span
                        aria-hidden="true"
                        className="col-start-1 row-start-1 invisible h-0 overflow-hidden select-none pointer-events-none font-heading font-bold tracking-[-0.02em] whitespace-nowrap"
                        style={{ fontSize: 'clamp(1rem, 3.8vw, 1.65rem)' }}
                      >
                        {longestRole}
                      </span>
                      <span className="sr-only">{currentRole}</span>
                      {shouldReduceMotion ? (
                        <span
                          className="col-start-1 row-start-1 font-heading font-bold tracking-[-0.02em] whitespace-nowrap"
                          style={{
                            color: 'var(--primary-strong)',
                            fontSize: 'clamp(1rem, 3.8vw, 1.65rem)',
                          }}
                        >
                          {currentRole}
                        </span>
                      ) : (
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={currentRole}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.16, ease: TRANSITION_EASE }}
                            aria-hidden="true"
                            className="col-start-1 row-start-1 inline-block font-heading font-bold tracking-[-0.02em] whitespace-nowrap will-change-transform"
                            style={{
                              color: 'var(--primary-strong)',
                              fontSize: 'clamp(1rem, 3.8vw, 1.65rem)',
                            }}
                          >
                            {currentRole}
                          </motion.span>
                        </AnimatePresence>
                      )}
                    </span>
                  </span>
                </span>
              </h1>
            </div>

            {/* One-line tagline */}
            <div className="w-full mb-7 max-md:mb-4">
              <p className="text-base sm:text-lg max-md:text-[13.5px] max-md:leading-[1.5] text-text-muted leading-relaxed max-w-lg">
                {profile.tagline}
              </p>
            </div>

            {/* Pill Slider + Download Resume */}
            <div className="w-full flex flex-col sm:flex-row sm:items-center gap-3.5 max-md:gap-2.5 mb-5 max-md:mb-3.5">
              <PillSlider
                label="slide to start"
                completedLabel="Opening doors..."
                onComplete={handleSlideStartComplete}
              />

              <Button
                href={profile.resumePath}
                download={profile.resumeFileName || 'Fenil_Rami_Resume_Updated.pdf'}
                variant="secondary"
                size="lg"
                leftIcon={<LuFileDown className="w-4 h-4 text-[var(--primary-strong)]" aria-hidden="true" />}
                aria-label="Download Resume (PDF)"
                className="h-14 max-md:h-12 max-md:w-full"
              >
                Download Resume
              </Button>
            </div>

            {/* Mono stack row */}
            <div
              aria-label="Core stack"
              className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] sm:text-xs text-text-muted tracking-[0.04em]"
            >
              {HERO_MONO_STACK.map((item, idx) => (
                <React.Fragment key={item}>
                  <span className="text-text font-medium">{item}</span>
                  {idx < HERO_MONO_STACK.length - 1 && (
                    <span aria-hidden="true" style={{ color: 'var(--accent)' }}>
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Compact About me text link + Contact icon row */}
            <div className="w-full flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary-strong)] hover:underline underline-offset-4 py-1 max-md:min-h-[40px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded"
              >
                <span>About me</span>
                <LuArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <span aria-hidden="true" className="hidden sm:inline-block h-4 w-px bg-border" />

              <ContactIconRow size="sm" />
            </div>
          </MotionDiv>

          {/* Right Column: Interactive Developer Desk (~60% width on desktop, full width below on mobile) */}
          <MotionDiv
            initial={shouldReduceMotion ? undefined : { opacity: 0, x: 24 }}
            animate={
              shouldReduceMotion
                ? undefined
                : introDone
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 24 }
            }
            transition={{ duration: 0.75, delay: 0.08, ease: TRANSITION_EASE }}
            style={
              shouldReduceMotion
                ? undefined
                : { scale: deskScale, y: deskY, opacity: deskOpacity }
            }
            className="relative z-10 w-full mt-10 max-md:mt-5 lg:mt-0 lg:w-[60%] lg:ml-auto h-[320px] max-md:h-[220px] sm:h-[390px] lg:h-[520px] xl:h-[560px] rounded-[28px] max-md:rounded-2xl overflow-hidden select-none will-change-transform"
          >
            {/* Keyboard-only accessible buttons mirroring 3D desk hotspots */}
            <div className="sr-only focus-within:not-sr-only focus-within:absolute focus-within:top-3 focus-within:left-6 focus-within:z-40 focus-within:flex focus-within:flex-wrap focus-within:gap-2">
              <button
                type="button"
                onClick={handleLaptopClick}
                className="px-3 py-1.5 rounded-full bg-surface text-text border-2 border-[var(--primary)] text-xs font-mono shadow-md focus:outline-none"
              >
                View projects
              </button>
              <button
                type="button"
                onClick={handleSkillsClick}
                className="px-3 py-1.5 rounded-full bg-surface text-text border-2 border-[var(--primary)] text-xs font-mono shadow-md focus:outline-none"
              >
                Open skills book
              </button>
              <button
                type="button"
                onClick={handleLampToggle}
                aria-pressed={lampOn}
                className="px-3 py-1.5 rounded-full bg-surface text-text border-2 border-[var(--primary)] text-xs font-mono shadow-md focus:outline-none"
              >
                Toggle lamp
              </button>
              <button
                type="button"
                onClick={handleMugClick}
                className="px-3 py-1.5 rounded-full bg-surface text-text border-2 border-[var(--primary)] text-xs font-mono shadow-md focus:outline-none"
              >
                Mug steam
              </button>
            </div>

            {/* Visual 3D Canvas (desktop) or Lightweight SVG/CSS Fallback */}
            <div
              aria-hidden="true"
              className={`relative w-full h-full ${hoverLabel ? 'cursor-pointer' : ''}`}
            >
              {use3DDesk ? (
                <Suspense fallback={<DeveloperDeskFallback {...sceneProps} />}>
                  <LazyDeveloperDesk3D {...sceneProps} paused={scenePaused} />
                </Suspense>
              ) : (
                <DeveloperDeskFallback {...sceneProps} />
              )}

              {/* Subtle vignette + narrow left-edge fade mask for seamless merge */}
              <div
                className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-16 z-10"
                style={{
                  background:
                    'linear-gradient(to right, var(--bg) 0%, transparent 100%)',
                }}
              />
              <div
                className="pointer-events-none absolute inset-0 z-10 rounded-[28px]"
                style={{
                  boxShadow: isDark
                    ? 'inset 0 0 64px rgba(14, 20, 36, 0.58)'
                    : 'inset 0 0 48px rgba(246, 248, 252, 0.48)',
                }}
              />

              {/* Hover tooltip badge for 3D objects */}
              <AnimatePresence>
                {hoverLabel && (
                  <motion.div
                    key={hoverLabel}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="pointer-events-none absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-surface/95 border border-border-strong shadow-md font-mono text-[11px] uppercase tracking-[0.12em] text-text"
                  >
                    {hoverLabel}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Subtle interaction legend pill with AA contrast in both themes */}
              <div className="pointer-events-none absolute bottom-3 right-4 z-20 hidden sm:flex items-center">
                <span className="px-3 py-1 rounded-full bg-surface/90 backdrop-blur-sm border border-border shadow-sm font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                  Click: Laptop · Skills Book · Lamp · Mug
                </span>
              </div>
            </div>
          </MotionDiv>
        </div>

        {/* Bottom Indicator Bar: rises from bottom/sides after introDone */}
        <MotionDiv
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
          animate={
            shouldReduceMotion
              ? undefined
              : introDone
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 18 }
          }
          transition={{ duration: 0.6, delay: 0.25, ease: TRANSITION_EASE }}
          className="mt-10 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-4"
        >
          <button
            type="button"
            onClick={() => scrollToSection('doors')}
            className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-text-muted hover:text-[var(--primary-strong)] transition-colors min-h-[44px]"
          >
            <LuArrowDown
              className="w-4 h-4 animate-bounce"
              style={{ color: 'var(--primary)' }}
              aria-hidden="true"
            />
            <span>Scroll to start</span>
          </button>

          <div
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] font-medium"
            style={{ color: 'var(--primary-strong)' }}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </span>
            <span>{profile.availabilityLabel}</span>
          </div>
        </MotionDiv>
      </Container>

      {/* Interactive 3D-cover Skills Book Modal */}
      <SkillsBookModal isOpen={skillsOpen} onClose={() => setSkillsOpen(false)} />
    </section>
  )
}
