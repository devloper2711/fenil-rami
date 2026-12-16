import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LuArrowUp, LuArrowRight } from 'react-icons/lu'
import { doors, footerContent, profile } from '../../data/content'
import { Container } from '../ui/Container'
import { ContactIconRow } from '../ui/ContactIconRow'
import { Button } from '../ui/Button'
import { RevealHeading } from '../ui/RevealHeading'
import { RollingText } from '../ui/RollingNumber'
import { scrollToSection } from './Layout'

function FooterClock() {
  const [istTime, setIstTime] = useState('')

  useEffect(() => {
    const update = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: profile.timezone || 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
          })
            .format(new Date())
            .toUpperCase()
        )
      } catch {
        setIstTime('IST')
      }
    }
    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [])

  return <RollingText value={istTime || 'IST'} />
}

export function Footer() {
  const location = useLocation()
  const navigate = useNavigate()

  const isHome = location.pathname === '/'

  const navigateToSection = (sectionId, e) => {
    if (e) e.preventDefault()
    if (isHome) {
      scrollToSection(sectionId)
    } else {
      navigate(`/#${sectionId}`)
    }
  }

  return (
    <footer className="border-t border-border bg-bg theme-transition">
      <Container className="py-14 md:py-16 max-md:py-8">
        {/* Big Footer CTA Line with Magnetic Hire Me button */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 max-md:gap-4 pb-12 mb-12 max-md:pb-6 max-md:mb-6 border-b border-border">
          <div>
            <p
              className="font-mono text-[11px] uppercase tracking-[0.22em] font-semibold mb-2"
              style={{ color: 'var(--primary-strong)' }}
            >
              {footerContent.ctaEyebrow || 'Next Step'}
            </p>
            <RevealHeading
              as="h2"
              className="font-heading text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-text leading-[1.1]"
            >
              {footerContent.ctaHeading || "Let's build something together."}
            </RevealHeading>
          </div>

          <Button
            href="/#contact"
            onClick={(e) => navigateToSection('contact', e)}
            variant="primary"
            size="lg"
            magnetic={true}
            rightIcon={<LuArrowRight className="w-4 h-4" aria-hidden="true" />}
            className="shrink-0"
          >
            Hire me
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 max-md:grid-cols-2 gap-10 max-md:gap-x-5 max-md:gap-y-6 pb-12 max-md:pb-6 border-b border-border">
          {/* Brand Summary */}
          <div className="md:col-span-5 max-md:col-span-2 space-y-4 max-md:space-y-3">
            <Link
              to="/"
              onClick={(e) => navigateToSection('hero', e)}
              className="inline-flex items-center gap-3 group"
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center font-heading font-extrabold text-sm"
                style={{
                  backgroundColor: 'var(--primary)',
                  color: 'var(--primary-text)',
                }}
              >
                {profile.initials}
              </div>
              <span className="font-heading font-bold text-lg text-text">
                {profile.name}
              </span>
            </Link>

            <p className="text-sm text-text-muted max-w-sm leading-relaxed">
              {profile.tagline}
            </p>

            {/* Contact Icon Buttons */}
            <ContactIconRow size="sm" className="pt-2" />
          </div>

          {/* Column 1: Work (the four doors) */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-text mb-4 max-md:mb-2">
              Work
            </h3>
            <ul className="space-y-2.5 max-md:space-y-0 text-sm text-text-muted">
              {doors.map((door) => (
                <li key={door.slug}>
                  <Link
                    to={`/doors/${door.slug}`}
                    className="hover:text-[var(--primary-strong)] transition-colors"
                  >
                    {door.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Navigate */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-text mb-4 max-md:mb-2">
              Navigate
            </h3>
            <ul className="space-y-2.5 max-md:space-y-0 text-sm text-text-muted">
              <li>
                <a
                  href="/#hero"
                  onClick={(e) => navigateToSection('hero', e)}
                  className="hover:text-[var(--primary-strong)] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => navigateToSection('about', e)}
                  className="hover:text-[var(--primary-strong)] transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/#my-story"
                  onClick={(e) => navigateToSection('my-story', e)}
                  className="hover:text-[var(--primary-strong)] transition-colors"
                >
                  My Story
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => navigateToSection('contact', e)}
                  className="hover:text-[var(--primary-strong)] transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[var(--primary-strong)] transition-colors">
                  All Projects
                </Link>
              </li>
              <li>
                <Link to="/resume" className="hover:text-[var(--primary-strong)] transition-colors">
                  Resume
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Status */}
          <div className="md:col-span-2 max-md:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-text mb-4">
              Status
            </h3>
            <ul className="space-y-2.5 text-sm text-text-muted">
              <li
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
                <span>Open to opportunities</span>
              </li>
              <li>{profile.location}</li>
              <li className="font-mono text-xs text-text tabular-nums">
                IST · <FooterClock />
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 max-md:pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 max-md:gap-2 text-xs text-text-muted">
          <p>{footerContent.copyright}</p>
          <button
            type="button"
            onClick={() => navigateToSection('hero')}
            className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-text-muted hover:text-[var(--primary-strong)] transition-colors min-h-[44px]"
          >
            <span>Back to top</span>
            <LuArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </footer>
  )
}
