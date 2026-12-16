import React, { useState, useRef, useEffect } from 'react'
import {
  LuMail,
  LuPhone,
  LuMapPin,
  LuCopy,
  LuCheck,
  LuArrowUpRight,
  LuFileDown,
} from 'react-icons/lu'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa6'
import { contactLinks, contactSection, profile } from '../../data/content'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import { PillSlider } from '../ui/PillSlider'
import { RevealHeading } from '../ui/RevealHeading'

async function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const copyTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const emailAddress = contactLinks.email || 'fenilrami1266@gmail.com'
  const mailtoHref = `mailto:${emailAddress}`
  const phoneDisplay = contactLinks.phone || '+91 9978643380'
  const phoneHref = contactLinks.phoneHref || 'tel:+919978643380'

  const handleSlideEmail = () => {
    window.location.href = mailtoHref
  }

  const handleCopyEmail = async () => {
    try {
      await copyToClipboard(emailAddress)
      setCopiedEmail(true)
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      window.location.href = mailtoHref
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 md:py-20 max-md:py-10 relative border-t border-border"
    >
      <Container>
        <div className="relative rounded-[28px] max-md:rounded-2xl bg-surface border border-border p-6 sm:p-10 lg:p-12 max-md:p-4 shadow-sm theme-transition">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 max-md:gap-5 items-center">
            {/* Left Column: Badge, Heading, One Short Line, Actions */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border font-mono text-[11px] uppercase tracking-[0.18em] font-semibold mb-5"
                style={{
                  backgroundColor: 'var(--primary-soft)',
                  borderColor: 'var(--primary-border)',
                  color: 'var(--primary-strong)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: 'var(--accent)' }}
                  aria-hidden="true"
                />
                {contactSection.tag}
              </span>

              <RevealHeading
                as="h2"
                id="contact-heading"
                className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-[-0.035em] text-text leading-[1.08] mb-3.5"
              >
                {contactSection.heading}
              </RevealHeading>

              <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-xl mb-7">
                {contactSection.subtext}
              </p>

              {/* Slider + Download Resume */}
              <div className="w-full flex flex-col sm:flex-row sm:items-center gap-3.5 max-md:gap-2.5">
                <PillSlider
                  label={contactSection.sliderLabel}
                  completedLabel="Opening email..."
                  icon={<LuMail className="w-5 h-5" />}
                  accentColor="var(--primary)"
                  onComplete={handleSlideEmail}
                  className="max-md:w-full"
                />

                <Button
                  href={profile.resumePath}
                  download={profile.resumeFileName || 'Fenil_Rami_Resume.pdf'}
                  variant="primary"
                  size="lg"
                  leftIcon={<LuFileDown className="w-4 h-4" aria-hidden="true" />}
                  aria-label="Download Resume (PDF)"
                  className="h-14 max-md:h-12 max-md:w-full"
                >
                  {contactSection.resumeLabel}
                </Button>
              </div>
            </div>

            {/* Right Column: Balanced Contact Panel (Each Method Listed Once) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-surface-2 border border-border p-5 sm:p-6 max-md:p-3.5 space-y-4 max-md:space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-border">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] font-semibold text-text-muted">
                    Direct Contact
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
                    <LuMapPin className="w-3.5 h-3.5 text-[var(--primary-strong)]" aria-hidden="true" />
                    Ahmedabad, IST
                  </span>
                </div>

                {/* Email Row with Copy Button */}
                <div className="flex items-center justify-between gap-3 max-md:gap-2 p-3 max-md:p-2.5 rounded-xl bg-surface border border-border">
                  <a
                    href={mailtoHref}
                    className="min-w-0 flex items-center gap-3 max-md:gap-2 text-sm font-medium text-text hover:text-[var(--primary-strong)] transition-colors"
                  >
                    <span
                      className="w-9 h-9 max-md:w-7 max-md:h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: 'var(--primary-soft)',
                        color: 'var(--primary-strong)',
                      }}
                    >
                      <LuMail className="w-4 h-4 max-md:w-3.5 max-md:h-3.5" aria-hidden="true" />
                    </span>
                    <span className="md:truncate max-md:break-all max-md:leading-tight font-mono text-xs max-md:text-[11px] sm:text-[13px]">{emailAddress}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 max-md:px-2.5 py-1.5 rounded-lg bg-surface-2 border border-border hover:border-[var(--primary-border)] font-mono text-[11px] font-medium text-text-muted hover:text-[var(--primary-strong)] transition-colors shrink-0 min-h-[34px]"
                  >
                    {copiedEmail ? (
                      <>
                        <LuCheck className="w-3.5 h-3.5 text-[var(--primary-strong)]" aria-hidden="true" />
                        <span className="text-[var(--primary-strong)]">Copied</span>
                      </>
                    ) : (
                      <>
                        <LuCopy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone & WhatsApp Grid (stacked on narrow mobile so full number shows without clipping) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-md:gap-2">
                  <a
                    href={phoneHref}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-surface border border-border hover:border-[var(--primary-border)] text-xs font-mono text-text hover:text-[var(--primary-strong)] transition-colors"
                  >
                    <LuPhone className="w-4 h-4 text-[var(--primary-strong)] shrink-0" aria-hidden="true" />
                    <span className="truncate">{phoneDisplay}</span>
                  </a>

                  {contactLinks.whatsapp && (
                    <a
                      href={contactLinks.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 p-3 rounded-xl bg-surface border border-border hover:border-[var(--primary-border)] text-xs font-mono text-text hover:text-[var(--primary-strong)] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FaWhatsapp className="w-4 h-4 text-[var(--primary-strong)] shrink-0" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </span>
                      <LuArrowUpRight className="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {/* GitHub & LinkedIn Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 max-md:grid-cols-2 gap-3 max-md:gap-2">
                  <a
                    href={contactLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 p-3 rounded-xl bg-surface border border-border hover:border-[var(--primary-border)] text-xs font-mono text-text hover:text-[var(--primary-strong)] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <SiGithub className="w-4 h-4 text-[var(--primary-strong)] shrink-0" aria-hidden="true" />
                      <span>GitHub</span>
                    </span>
                    <LuArrowUpRight className="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={contactLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 p-3 rounded-xl bg-surface border border-border hover:border-[var(--primary-border)] text-xs font-mono text-text hover:text-[var(--primary-strong)] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FaLinkedin className="w-4 h-4 text-[var(--primary-strong)] shrink-0" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </span>
                    <LuArrowUpRight className="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
