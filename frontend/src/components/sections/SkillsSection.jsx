import React, { useState, useRef, useEffect } from 'react'
import { LuPause, LuPlay } from 'react-icons/lu'
import { techStack } from '../../data/content'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'
import { Chip } from '../ui/Chip'
import { TechIcon } from '../ui/TechIcon'

export function SkillsSection() {
  const [paused, setPaused] = useState(false)
  const [marqueeVisible, setMarqueeVisible] = useState(true)
  const marqueeRef = useRef(null)

  useEffect(() => {
    const el = marqueeRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const obs = new IntersectionObserver(
      ([entry]) => setMarqueeVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const isTrackPaused = paused || !marqueeVisible

  return (
    <Section
      id="tech-stack"
      eyebrow="Tech Stack"
      eyebrowColor="var(--primary-strong)"
      title="Tools &amp; technologies I build with."
      description="Production stack spanning Python backends, relational databases, React frontends, and applied AI automation."
      headerAction={
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? 'Play technology marquee' : 'Pause technology marquee'}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border hover:border-[var(--primary-border)] text-xs font-mono uppercase tracking-wider text-text-muted hover:text-text transition-colors min-h-[40px]"
        >
          {paused ? (
            <>
              <LuPlay className="w-3.5 h-3.5" style={{ color: 'var(--primary-strong)' }} aria-hidden="true" />
              <span>Play marquee</span>
            </>
          ) : (
            <>
              <LuPause className="w-3.5 h-3.5" style={{ color: 'var(--primary-strong)' }} aria-hidden="true" />
              <span>Pause marquee</span>
            </>
          )}
        </button>
      }
    >
      {/* Opposite-Direction 2-Row Infinite GPU Marquee Strip (pauses automatically off-screen) */}
      <div
        ref={marqueeRef}
        className="marquee-wrapper relative mb-10 max-md:mb-6 overflow-hidden rounded-[26px] max-md:rounded-2xl border border-border bg-surface py-4 max-md:py-3 space-y-3 max-md:space-y-2 shadow-sm theme-transition"
        aria-label="Core technology strip"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 max-md:w-8 z-10"
          style={{
            background: 'linear-gradient(to right, var(--surface), transparent)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 max-md:w-8 z-10"
          style={{
            background: 'linear-gradient(to left, var(--surface), transparent)',
          }}
        />

        {/* Row 1: moves left */}
        <div
          className="marquee-track items-center gap-3 px-4"
          data-direction="left"
          data-paused={isTrackPaused}
        >
          {[...techStack.marquee, ...techStack.marquee].map((item, idx) => (
            <Chip
              key={`row1-${item}-${idx}`}
              size="md"
              icon={<TechIcon name={item} className="w-4 h-4 text-[var(--primary-strong)]" />}
              className="shrink-0"
            >
              {item}
            </Chip>
          ))}
        </div>

        {/* Row 2: moves right */}
        <div
          className="marquee-track items-center gap-3 px-4"
          data-direction="right"
          data-paused={isTrackPaused}
        >
          {[...(techStack.marqueeRowTwo || techStack.marquee), ...(techStack.marqueeRowTwo || techStack.marquee)].map((item, idx) => (
            <Chip
              key={`row2-${item}-${idx}`}
              size="md"
              accentKey={idx % 3 === 0 ? 'ai' : undefined}
              icon={<TechIcon name={item} className="w-4 h-4 text-[var(--accent-strong)]" />}
              className="shrink-0"
            >
              {item}
            </Chip>
          ))}
        </div>
      </div>

      {/* Grouped Tech Stack Cards (2 columns on mobile <= 767px) */}
      <div className="grid grid-cols-1 max-md:grid-cols-2 max-md:gap-2.5 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {techStack.groups.map((group, idx) => {
          const countColor = 'var(--primary-strong)'
          const isOrphanLast =
            techStack.groups.length % 3 === 1 && idx === techStack.groups.length - 1
          return (
            <Card
              key={group.title}
              className={`p-6 max-md:p-3 max-md:rounded-2xl min-w-0 flex flex-col justify-between ${
                group.accentKey === 'erp' ? 'bg-[var(--cream)] border-[var(--cream-border)]' : ''
              } ${isOrphanLast ? 'max-md:col-span-2 md:col-span-2 lg:col-span-3' : ''}`}
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2 pb-3 max-md:pb-2 mb-4 max-md:mb-2.5 border-b border-border">
                  <h3 className="font-heading font-bold text-base text-text">
                    {group.title}
                  </h3>
                  <span
                    className="font-mono text-[11px] font-semibold shrink-0"
                    style={{ color: countColor }}
                  >
                    {group.items.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 max-md:gap-1.5">
                  {group.items.map((tech) => (
                    <Chip
                      key={tech}
                      size="sm"
                      accentKey={group.accentKey === 'ai' ? 'ai' : group.accentKey === 'erp' ? null : 'backend'}
                      icon={<TechIcon name={tech} className="w-3.5 h-3.5" />}
                    >
                      {tech}
                    </Chip>
                  ))}
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </Section>
  )
}
