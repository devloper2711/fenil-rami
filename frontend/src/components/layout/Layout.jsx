import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { ScrollProgress } from './ScrollProgress'
import { CompanyBanner } from './CompanyBanner'
import { IntroScreen } from './IntroScreen'
import { CustomCursor } from '../ui/CustomCursor'
import { useIntro } from '../../context/IntroContext'
import { pageTransitionVariants } from '../../lib/motion'

export function scrollToSection(sectionId) {
  window.dispatchEvent(new CustomEvent('portfolio:ensure-sections'))
  const attemptScroll = (retriesLeft) => {
    const target = document.getElementById(sectionId)
    if (!target) {
      if (retriesLeft > 0) {
        window.setTimeout(() => attemptScroll(retriesLeft - 1), 60)
      }
      return
    }
    if (window.__lenisInstance) {
      window.__lenisInstance.scrollTo(target, { offset: -72, duration: 1.05 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }
  attemptScroll(8)
}

export function Layout() {
  const { pathname, hash } = useLocation()
  const shouldReduceMotion = useReducedMotion()
  const { introDone } = useIntro()

  // Initialize Lenis smooth scroll on desktop only (dynamically loaded so mobile parses zero extra JS)
  useEffect(() => {
    const isDesktop =
      typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches
    if (shouldReduceMotion || !isDesktop) {
      window.__lenisInstance = null
      return undefined
    }

    let cancelled = false
    let lenis = null
    let rafId = 0

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      })

      window.__lenisInstance = lenis

      const raf = (time) => {
        if (cancelled) return
        lenis.raf(time)
        rafId = window.requestAnimationFrame(raf)
      }
      rafId = window.requestAnimationFrame(raf)
    })

    return () => {
      cancelled = true
      if (rafId) window.cancelAnimationFrame(rafId)
      if (lenis) lenis.destroy()
      window.__lenisInstance = null
    }
  }, [shouldReduceMotion])

  // Pause/resume Lenis when introDone changes
  useEffect(() => {
    if (!window.__lenisInstance) return
    if (introDone) {
      window.__lenisInstance.start()
    } else {
      window.__lenisInstance.stop()
    }
  }, [introDone])

  // Wait until introDone before scrolling to #hash; keep page at top while intro plays
  useEffect(() => {
    if (!introDone) {
      window.scrollTo(0, 0)
      return
    }

    if (hash) {
      const id = hash.replace('#', '')
      const t = window.setTimeout(() => {
        scrollToSection(id)
      }, 120)
      return () => window.clearTimeout(t)
    }

    if (window.__lenisInstance) {
      window.__lenisInstance.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash, introDone])

  return (
    <div className="relative min-h-[100dvh] flex flex-col bg-bg text-text overflow-x-clip theme-transition">
      {/* Continuous near-black teal radial corner glows in dark theme */}
      <div aria-hidden="true" className="dark-ambient-bg pointer-events-none fixed inset-0 z-0" />

      {/* Cinematic Intro Overlay (renders synchronously on first paint) */}
      <IntroScreen />

      {/* Accessible skip link */}
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Progress indicator */}
      <ScrollProgress />

      {/* Subtle desktop cursor (dot + ring) */}
      <CustomCursor active={introDone} />

      {/* Real page content stays in the DOM for SEO/perf, visually hidden until intro finishes */}
      <div
        className={`flex-1 flex flex-col transition-opacity duration-300 ${
          introDone ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <CompanyBanner />
        <Navbar />

        <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 focus:outline-none">
          {shouldReduceMotion ? (
            <Outlet />
          ) : (
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={pathname}
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageTransitionVariants}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          )}
        </main>

        <Footer />
      </div>
    </div>
  )
}
