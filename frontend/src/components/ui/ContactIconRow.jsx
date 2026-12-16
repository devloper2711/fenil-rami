import React, { useState, useRef, useEffect } from 'react'
import { LuMail, LuPhone, LuCheck } from 'react-icons/lu'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'
import clsx from 'clsx'
import { contactLinks } from '../../data/content'

async function copyText(value) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(value)
    return
  }
  const textarea = document.createElement('textarea')
  textarea.value = value
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

/**
 * Shared icon button row for Email, Phone (copy + toast; tel: on mobile),
 * GitHub, and LinkedIn. Uses Teal and Orange accents only.
 */
export function ContactIconRow({ size = 'md', className = '' }) {
  const [copiedField, setCopiedField] = useState(null) // 'email' | 'phone' | null
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const phoneDisplay = contactLinks.phone || '+91 9978643380'
  const phoneHref = contactLinks.phoneHref || `tel:${phoneDisplay.replace(/\s+/g, '')}`
  const emailDisplay = contactLinks.email || 'fenilrami1266@gmail.com'
  const emailHref = `mailto:${emailDisplay}`

  const triggerToast = (field) => {
    setCopiedField(field)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopiedField(null), 2200)
  }

  const handleEmailClick = async (e) => {
    // Allow modifier click (Cmd/Ctrl/Shift) to trigger default mailto
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    try {
      await copyText(emailDisplay)
      triggerToast('email')
    } catch {
      window.location.href = emailHref
    }
  }

  const handlePhoneClick = async (e) => {
    const isMobile =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768)

    if (isMobile) {
      return
    }

    e.preventDefault()
    try {
      await copyText(phoneDisplay)
      triggerToast('phone')
    } catch {
      window.location.href = phoneHref
    }
  }

  const sizeClass = size === 'sm' ? 'w-10 h-10' : 'w-11 h-11'
  const iconSizeClass = size === 'sm' ? 'w-4 h-4' : 'w-[18px] h-[18px]'

  const baseButtonClass = clsx(
    sizeClass,
    'relative rounded-full bg-surface-2 border border-border hover:border-[var(--primary-border)]',
    'flex items-center justify-center text-text-muted hover:text-[var(--primary-strong)]',
    'transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:shadow-sm',
    'motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100',
    'focus-visible:outline-none theme-transition'
  )

  return (
    <div className={clsx('flex items-center gap-3', className)}>
      {/* Email (copies address + toast on click) */}
      <div className="relative inline-flex">
        <a
          href={emailHref}
          onClick={handleEmailClick}
          aria-label={`Copy email address ${emailDisplay}`}
          title={`Click to copy: ${emailDisplay}`}
          className={baseButtonClass}
        >
          {copiedField === 'email' ? (
            <LuCheck
              className={clsx(iconSizeClass, 'text-[var(--primary-strong)]')}
              aria-hidden="true"
            />
          ) : (
            <LuMail className={iconSizeClass} aria-hidden="true" />
          )}
        </a>

        {copiedField === 'email' && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-[var(--primary)] text-[var(--primary-text)] font-mono text-[11px] font-semibold shadow-md z-30"
          >
            Email copied
          </div>
        )}
      </div>

      {/* Phone */}
      <div className="relative inline-flex">
        <a
          href={phoneHref}
          onClick={handlePhoneClick}
          aria-label={`Call or copy phone number ${phoneDisplay}`}
          title={`Phone: ${phoneDisplay}`}
          className={clsx(
            baseButtonClass,
            'hover:border-[var(--accent-border)] hover:text-[var(--accent-strong)]'
          )}
        >
          {copiedField === 'phone' ? (
            <LuCheck
              className={clsx(iconSizeClass, 'text-[var(--primary-strong)]')}
              aria-hidden="true"
            />
          ) : (
            <LuPhone className={iconSizeClass} aria-hidden="true" />
          )}
        </a>

        {copiedField === 'phone' && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-[var(--primary)] text-[var(--primary-text)] font-mono text-[11px] font-semibold shadow-md z-30"
          >
            Phone copied
          </div>
        )}
      </div>

      {/* GitHub */}
      <a
        href={contactLinks.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile of Fenil Rami"
        title="GitHub"
        className={baseButtonClass}
      >
        <SiGithub className={iconSizeClass} aria-hidden="true" />
      </a>

      {/* LinkedIn */}
      <a
        href={contactLinks.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile of Fenil Rami"
        title="LinkedIn"
        className={baseButtonClass}
      >
        <FaLinkedin className={iconSizeClass} aria-hidden="true" />
      </a>
    </div>
  )
}
