import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { LuMenu, LuX, LuSun, LuMoon, LuArrowUpRight } from 'react-icons/lu'
import { navItems, profile } from '../../data/content'
import { useTheme } from '../../context/ThemeContext'
import { useIntro } from '../../context/IntroContext'
import { ContactIconRow } from '../ui/ContactIconRow'
import { Button } from '../ui/Button'
import { RollingText } from '../ui/RollingNumber'
import { scrollToSection } from './Layout'
import { TRANSITION_EASE } from '../../lib/motion'

function LiveClock({ active = true, className = '' }) {
  const [timeString, setTimeString] = useState('')

  useEffect(() => {
    if (!active) return undefined
    const formatIST = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: profile.timezone || 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date())
        setTimeString(formatted.toUpperCase())
      } catch {
        setTimeString('IST')
      }
    }

    formatIST()
    const timer = setInterval(formatIST, 1000)
    return () => clearInterval(timer)
  }, [active])

  return <RollingText value={timeString || 'IST'} className={className} />
}

function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme()
  const shouldReduceMotion = useReducedMotion()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={(e) => toggleTheme(e)}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="relative w-10 h-10 rounded-full bg-surface border border-border hover:border-border-strong flex items-center justify-center text-text transition-colors duration-200 overflow-hidden shrink-0"
    >
      {shouldReduceMotion ? (
        isDark ? (
          <LuSun className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
        ) : (
          <LuMoon className="w-4 h-4 text-[var(--primary-strong)]" aria-hidden="true" />
        )
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center justify-center"
          >
            {isDark ? (
              <LuSun className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            ) : (
              <LuMoon className="w-4 h-4 text-[var(--primary-strong)]" aria-hidden="true" />
            )}
          </motion.span>
        </AnimatePresence>
      )}
    </button>
  )
}

export function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const shouldReduceMotion = useReducedMotion()
  const { introDone } = useIntro()
  const [activeSection, setActiveSection] = useState('hero')
  const [menuOpen, setMenuOpen] = useState(false)
  const dialogRef = useRef(null)

  const isHomePage = location.pathname === '/'

  useEffect(() => {
    if (!isHomePage) {
      setActiveSection('')
      return
    }

    const sectionIds = navItems.map((item) => item.sectionId)

    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (docHeight - scrollBottom <= 90) {
        const contactEl = document.getElementById('contact')
        if (contactEl) {
          setActiveSection('contact')
          return
        }
      }

      const thresholdY = 140
      let current = sectionIds[0] || 'hero'

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= thresholdY) {
          current = id
        }
      }

      setActiveSection(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [isHomePage])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (menuOpen && !dialog.open) {
      dialog.showModal()
    } else if (!menuOpen && dialog.open) {
      dialog.close()
    }
  }, [menuOpen])

  // Lock page scroll while mobile menu dialog is open
  useEffect(() => {
    if (!menuOpen) return undefined
    const prevOverflow = document.body.style.overflow
    const prevDocOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    window.__lenisInstance?.stop?.()

    return () => {
      document.body.style.overflow = prevOverflow
      document.documentElement.style.overflow = prevDocOverflow
      window.__lenisInstance?.start?.()
    }
  }, [menuOpen])

  const handleNavClick = (sectionId, e) => {
    if (e) e.preventDefault()
    const wasMenuOpen = menuOpen
    setMenuOpen(false)

    const navigateTarget = () => {
      if (isHomePage) {
        scrollToSection(sectionId)
        window.history.replaceState(null, '', `/#${sectionId}`)
        setActiveSection(sectionId)
      } else {
        navigate(`/#${sectionId}`)
      }
    }

    if (wasMenuOpen) {
      window.setTimeout(navigateTarget, 45)
    } else {
      navigateTarget()
    }
  }

  const HeaderTag = shouldReduceMotion ? 'header' : motion.header

  return (
    <>
      <HeaderTag
        initial={shouldReduceMotion ? undefined : { opacity: 0, y: -24 }}
        animate={
          shouldReduceMotion
            ? undefined
            : introDone
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: -24 }
        }
        transition={{ duration: 0.55, ease: TRANSITION_EASE }}
        className="sticky top-0 z-40 w-full border-b border-border glass-nav theme-transition"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 md:gap-3">
          {/* Brand Monogram */}
          <Link
            to="/"
            onClick={(e) => {
              if (isHomePage) {
                e.preventDefault()
                scrollToSection('hero')
              }
            }}
            className="flex items-center gap-2 md:gap-2.5 group rounded-full p-1 pr-1 md:pr-2 focus-visible:outline-none shrink-0"
          >
            <div
              aria-hidden="true"
              className="w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center font-heading font-extrabold text-sm transition-transform group-hover:scale-105 shrink-0"
              style={{
                backgroundColor: 'var(--primary)',
                color: 'var(--primary-text)',
              }}
            >
              {profile.initials}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-heading font-bold text-[13px] min-[360px]:text-sm sm:text-base tracking-tight text-text leading-tight whitespace-nowrap">
                {profile.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted leading-none hidden sm:inline-block">
                {profile.location}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const isActive =
                (isHomePage && activeSection === item.sectionId) ||
                (!isHomePage && item.sectionId === 'doors' && location.pathname.startsWith('/doors')) ||
                (!isHomePage && item.sectionId === 'projects' && location.pathname.startsWith('/projects'))
              return (
                <a
                  key={item.sectionId}
                  href={`/#${item.sectionId}`}
                  onClick={(e) => handleNavClick(item.sectionId, e)}
                  className={`whitespace-nowrap px-3 py-2 rounded-full text-xs xl:text-[13px] font-medium transition-colors duration-200 min-h-[40px] inline-flex items-center border ${
                    isActive
                      ? 'text-[var(--primary-strong)] bg-[var(--primary-soft)] border-[var(--primary-border)] font-semibold'
                      : 'text-text-muted hover:text-text hover:bg-surface-2 border-transparent'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Right Status & Actions: Theme Toggle + Live IST + Available + Hire Me */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <ThemeToggleButton />

            <div className="hidden xl:flex px-3 py-1.5 rounded-full bg-surface border border-border items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-text-muted">
              <span>Ahmedabad, IST</span>
              <span className="opacity-35" aria-hidden="true">·</span>
              <LiveClock
                active={typeof window === 'undefined' || window.innerWidth >= 1280}
                className="text-text font-medium"
              />
            </div>

            <a
              href="/#contact"
              onClick={(e) => handleNavClick('contact', e)}
              className="hidden xl:inline-flex px-3 py-1.5 rounded-full items-center gap-2 text-xs font-medium transition-colors border"
              style={{
                backgroundColor: 'var(--primary-soft)',
                borderColor: 'var(--primary-border)',
                color: 'var(--primary-strong)',
              }}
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
            </a>

            <Button
              href="/#contact"
              onClick={(e) => handleNavClick('contact', e)}
              variant="primary"
              size="sm"
              className="px-4 py-2 text-xs min-h-[40px]"
            >
              Hire me
            </Button>
          </div>

          {/* Mobile Controls (fits down to 320px without wrap or overflow) */}
          <div className="flex md:hidden items-center gap-1.5 min-[360px]:gap-2 shrink-0">
            <Button
              href="/#contact"
              onClick={(e) => handleNavClick('contact', e)}
              variant="primary"
              size="sm"
              className="max-[375px]:!px-2.5 max-[375px]:!text-[11px] px-3.5 py-2 text-xs min-h-[40px]"
            >
              Hire me
            </Button>
            <ThemeToggleButton />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-dialog"
              className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center text-text hover:border-border-strong transition-colors shrink-0"
            >
              <LuMenu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </HeaderTag>

      {/* Full-screen Accessible Mobile Navigation Dialog */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-dialog"
        aria-label="Mobile navigation menu"
        onClose={() => setMenuOpen(false)}
        className="m-0 p-0 w-full h-[100dvh] max-w-none max-h-none bg-bg text-text border-0 overflow-y-auto"
      >
        <div className="min-h-[100dvh] flex flex-col justify-between px-4 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center font-heading font-bold text-sm"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-text)' }}
              >
                {profile.initials}
              </div>
              <span className="font-heading font-semibold text-base text-text">{profile.name}</span>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggleButton />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-full bg-surface border border-border-strong flex items-center justify-center text-text"
              >
                <LuX className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav aria-label="Mobile Navigation" className="my-auto py-6 flex flex-col gap-2.5">
            {navItems.map((item, idx) => (
              <a
                key={item.sectionId}
                href={`/#${item.sectionId}`}
                onClick={(e) => handleNavClick(item.sectionId, e)}
                className="group flex items-center justify-between py-3.5 px-5 rounded-2xl bg-surface border border-border hover:border-[var(--primary-border)] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-text-muted">0{idx + 1}</span>
                  <span className="font-heading text-xl font-bold text-text">{item.label}</span>
                </div>
                <LuArrowUpRight className="w-5 h-5 text-text-muted group-hover:text-[var(--primary-strong)] transition-colors" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-border space-y-5">
            <ContactIconRow size="sm" />

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono uppercase tracking-wider text-text-muted">
              <span>
                Ahmedabad, IST · <LiveClock active={menuOpen} className="text-text font-medium" />
              </span>
              <span
                className="inline-flex items-center gap-2 font-medium"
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
                {profile.availabilityLabel}
              </span>
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}
