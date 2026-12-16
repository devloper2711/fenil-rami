import React, { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { LuX, LuChevronLeft, LuChevronRight, LuFileDown } from 'react-icons/lu'
import { profile, techStack } from '../../data/content'
import { Button } from '../ui/Button'
import { Chip } from '../ui/Chip'
import { TechIcon } from '../ui/TechIcon'

/**
 * Interactive 3D-opening Skills Book Modal (desktop) / slide-up sheet (mobile).
 * Reads grouped skills directly from content.js (`techStack.groups`).
 */
export function SkillsBookModal({ isOpen, onClose }) {
  const dialogRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [coverOpened, setCoverOpened] = useState(false)
  const [pageIndex, setPageIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const groups = techStack.groups || []
  // 2 groups per spread on desktop; 1 group per page on mobile, or 3 spreads total (2 groups each = 6 groups -> 3 pages!)
  const spreads = []
  for (let i = 0; i < groups.length; i += 2) {
    spreads.push(groups.slice(i, i + 2))
  }
  const totalPages = Math.max(1, spreads.length)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      setPageIndex(0)
      setDirection(1)
      setCoverOpened(false)
      dialog.showModal()

      if (shouldReduceMotion) {
        setCoverOpened(true)
      } else {
        const t = window.setTimeout(() => {
          setCoverOpened(true)
        }, 120)
        return () => window.clearTimeout(t)
      }
    } else if (!isOpen && dialog.open) {
      dialog.close()
      setCoverOpened(false)
    }
  }, [isOpen, shouldReduceMotion])

  const handleClose = () => {
    setCoverOpened(false)
    if (typeof onClose === 'function') onClose()
  }

  const goPrev = () => {
    if (pageIndex <= 0) return
    setDirection(-1)
    setPageIndex((p) => p - 1)
  }

  const goNext = () => {
    if (pageIndex >= totalPages - 1) return
    setDirection(1)
    setPageIndex((p) => p + 1)
  }

  const currentSpread = spreads[pageIndex] || []
  const isLastPage = pageIndex === totalPages - 1

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="skills-book-title"
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          handleClose()
        }
      }}
      className="m-0 md:m-auto mt-auto w-full md:w-[min(92vw,760px)] max-w-none max-h-[88dvh] md:max-h-[85vh] rounded-t-[28px] md:rounded-[28px] bg-transparent border-0 p-0 text-text overflow-visible"
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 24 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full rounded-t-[28px] md:rounded-[28px] bg-surface border border-border-strong shadow-2xl overflow-hidden flex flex-col max-h-[88dvh] md:max-h-[85vh]"
      >
        {/* Top Book Spine / Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#2553E6] text-white">
          <div className="flex items-center gap-3">
            <span className="font-heading text-lg font-extrabold tracking-tight" id="skills-book-title">
              Skills
            </span>
            <span className="text-xs font-serif italic text-[#F6F8FC]/90">
              by {profile.name}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#F6F8FC]/85">
              Page {pageIndex + 1} / {totalPages}
            </span>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close skills book"
              autoFocus
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors"
            >
              <LuX className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3D Book Cover Reveal Stage + Flipping Pages */}
        <div className="relative flex-1 overflow-y-auto p-6 sm:p-8 bg-surface-2 text-text">
          {/* Desktop 3D Cover Overlay that swings open (~900ms) */}
          {!shouldReduceMotion && (
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute inset-0 z-20"
              style={{ perspective: '1600px' }}
            >
              <div
                className="w-full h-full bg-[#2553E6] text-[#F6F8FC] flex flex-col items-center justify-center p-10 shadow-2xl"
                style={{
                  transformOrigin: 'left center',
                  transform: coverOpened ? 'rotateY(-165deg)' : 'rotateY(0deg)',
                  opacity: coverOpened ? 0 : 1,
                  transition: 'transform 900ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease 520ms',
                  backfaceVisibility: 'hidden',
                }}
              >
                <div className="border border-[#F6F8FC]/30 rounded-2xl px-12 py-10 text-center">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.28em] text-[#F6F8FC]/80 mb-3">
                    Technical Reference
                  </span>
                  <span className="block font-heading text-5xl font-extrabold tracking-tight text-[#F6F8FC]">
                    Skills
                  </span>
                  <span
                    className="block mt-4 text-xl italic text-[#F6F8FC]/90"
                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                  >
                    {profile.name}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Page Content with Flip Animation */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={pageIndex}
              custom={direction}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotateY: direction > 0 ? 18 : -18, x: direction > 0 ? 24 : -24 }
              }
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, rotateY: 0, x: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotateY: direction > 0 ? -18 : 18, x: direction > 0 ? -24 : 24 }
              }
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {currentSpread.map((group) => (
                <div
                  key={group.title}
                  className="p-5 sm:p-6 rounded-2xl bg-surface border border-border shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-border">
                      <h3 className="font-heading text-lg font-bold text-text">
                        {group.title}
                      </h3>
                      <span
                        className="font-mono text-[11px] font-semibold"
                        style={{
                          color:
                            group.accentKey === 'ai'
                              ? 'var(--accent-strong)'
                              : 'var(--primary-strong)',
                        }}
                      >
                        {group.items.length} skills
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <Chip
                          key={skill}
                          size="sm"
                          accentKey={group.accentKey === 'ai' ? 'ai' : 'backend'}
                          icon={<TechIcon name={skill} className="w-3.5 h-3.5" />}
                        >
                          {skill}
                        </Chip>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Last Page Resume CTA */}
          {isLastPage && (
            <div className="mt-6 p-5 rounded-2xl bg-surface border border-[var(--primary-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-heading text-base font-bold text-text">
                  Want the full one-page summary?
                </p>
                <p className="text-xs text-text-muted mt-0.5">
                  Download Fenil Rami&apos;s updated PDF resume directly.
                </p>
              </div>
              <Button
                href={profile.resumePath}
                download={profile.resumeFileName || 'Fenil_Rami_Resume_Updated.pdf'}
                variant="primary"
                size="sm"
                leftIcon={<LuFileDown className="w-4 h-4" aria-hidden="true" />}
              >
                Download Resume
              </Button>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="flex items-center justify-between px-6 py-4 bg-surface border-t border-border">
          <button
            type="button"
            onClick={goPrev}
            disabled={pageIndex === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-2 border border-border hover:border-[var(--primary-border)] disabled:opacity-40 disabled:pointer-events-none text-xs font-mono font-medium text-text transition-colors min-h-[40px]"
          >
            <LuChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-2" aria-hidden="true">
            {spreads.map((_, idx) => (
              <span
                key={idx}
                className={`h-2 rounded-full transition-all duration-200 ${
                  idx === pageIndex ? 'w-6 bg-[var(--primary)]' : 'w-2 bg-border-strong'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={pageIndex >= totalPages - 1}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-2 border border-border hover:border-[var(--primary-border)] disabled:opacity-40 disabled:pointer-events-none text-xs font-mono font-medium text-text transition-colors min-h-[40px]"
          >
            <span>Next</span>
            <LuChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </dialog>
  )
}
