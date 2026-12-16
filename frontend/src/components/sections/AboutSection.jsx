import React, { useState } from 'react'
import { LuFileDown, LuMail, LuGraduationCap, LuBriefcase, LuMapPin } from 'react-icons/lu'
import { aboutSection, portfolioStats, profile } from '../../data/content'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { Counter } from '../ui/Counter'
import { scrollToSection } from '../layout/Layout'

const HIGHLIGHT_STYLES = {
  backend: {
    bg: 'var(--card-blue-soft)',
    border: 'var(--card-blue-border)',
    text: 'var(--card-blue-ink)',
    cardBg: 'linear-gradient(150deg, var(--card-blue-soft) 0%, var(--surface) 72%)',
  },
  frontend: {
    bg: 'var(--card-violet-soft)',
    border: 'var(--card-violet-border)',
    text: 'var(--card-violet-ink)',
    cardBg: 'linear-gradient(150deg, var(--card-violet-soft) 0%, var(--surface) 72%)',
  },
  erp: {
    bg: 'var(--card-emerald-soft)',
    border: 'var(--card-emerald-border)',
    text: 'var(--card-emerald-ink)',
    cardBg: 'linear-gradient(150deg, var(--card-emerald-soft) 0%, var(--surface) 72%)',
  },
  ai: {
    bg: 'var(--card-coral-soft)',
    border: 'var(--card-coral-border)',
    text: 'var(--card-coral-ink)',
    cardBg: 'linear-gradient(150deg, var(--card-coral-soft) 0%, var(--surface) 72%)',
  },
}

export function AboutSection() {
  const [imgError, setImgError] = useState(false)

  return (
    <Section
      id="about"
      eyebrow={aboutSection.eyebrow}
      title={aboutSection.heading}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-md:gap-4 lg:gap-12 items-start">
        {/* Left: Framed Photo Card with caption badge (compact row on mobile <= 767px) */}
        <div className="lg:col-span-5">
          <div className="rounded-[24px] max-md:rounded-2xl p-4 max-md:p-3 sm:p-5 max-md:flex max-md:items-center max-md:gap-3.5 bg-[var(--cream)] border border-[var(--cream-border)] shadow-sm theme-transition">
            <div className="relative rounded-[18px] max-md:rounded-xl overflow-hidden bg-surface border border-border aspect-[4/5] max-md:w-[122px] max-md:h-[146px] max-md:shrink-0">
              {!imgError && profile.portrait?.src ? (
                <picture className="block w-full h-full">
                  {profile.portrait?.mobileSrc && (
                    <source media="(max-width: 767px)" srcSet={profile.portrait.mobileSrc} type="image/webp" />
                  )}
                  <img
                    src={profile.portrait.src}
                    alt={profile.portrait.alt}
                    width={360}
                    height={541}
                    loading="eager"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                </picture>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-surface-2 p-8 max-md:p-3 text-center">
                  <span
                    className="w-20 h-20 max-md:w-12 max-md:h-12 rounded-full flex items-center justify-center font-heading text-3xl max-md:text-xl font-extrabold mb-3 max-md:mb-1"
                    style={{
                      backgroundColor: 'var(--primary-soft)',
                      color: 'var(--primary-strong)',
                    }}
                  >
                    {profile.initials}
                  </span>
                  <p className="font-heading text-lg max-md:text-xs font-bold text-text">{profile.name}</p>
                </div>
              )}
            </div>

            <div className="mt-4 max-md:mt-0 max-md:flex-1 max-md:min-w-0 flex max-md:flex-col items-center max-md:items-start justify-between gap-3 max-md:gap-2 px-1 max-md:px-0">
              <span
                className="inline-flex items-center gap-2 px-3.5 max-md:px-2.5 py-1.5 max-md:py-1 rounded-full font-mono text-[11px] font-semibold border max-w-full"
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
                <span className="max-md:leading-snug">{aboutSection.captionBadge}</span>
              </span>

              <p className="hidden max-md:block text-[12px] text-text-muted leading-snug">
                {aboutSection.infoRow[0]} · {aboutSection.infoRow[2]}
              </p>
            </div>
          </div>
        </div>

        {/* Right: 3-Sentence Summary, 4 Highlight Cards, Info Row & CTAs */}
        <div className="lg:col-span-7 space-y-7 max-md:space-y-4">
          <p className="text-base sm:text-lg max-md:text-[13px] max-md:leading-[1.5] text-text-muted leading-relaxed">
            {aboutSection.summary}
          </p>

          {/* 4 Highlight Cards (2 columns on mobile <= 767px) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 max-md:grid-cols-2 max-md:gap-2.5 gap-4">
            {aboutSection.highlights.map((item) => {
              const style = HIGHLIGHT_STYLES[item.accentKey] || HIGHLIGHT_STYLES.backend
              return (
                <Card
                  key={item.id}
                  className="p-5 max-md:p-3 max-md:rounded-2xl min-w-0 flex flex-col justify-between"
                  style={{
                    backgroundImage: style.cardBg,
                    borderColor: style.border,
                  }}
                >
                  <div>
                    <span
                      className="inline-block px-2.5 py-1 rounded-full font-mono text-[11px] font-semibold border mb-3 max-md:mb-2 max-w-full"
                      style={{
                        backgroundColor: style.bg,
                        borderColor: style.border,
                        color: style.text,
                      }}
                    >
                      {item.title}
                    </span>
                    <p className="text-sm max-md:text-[11.5px] max-md:leading-[1.45] text-text leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Info Row */}
          <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2.5 max-md:gap-x-3 max-md:gap-y-1.5 text-xs sm:text-sm max-md:text-[11.5px] text-text-muted border-t border-border">
            <span className="inline-flex items-center gap-1.5 pt-3 max-md:pt-2">
              <LuGraduationCap className="w-4 h-4 text-[var(--primary-strong)] shrink-0" aria-hidden="true" />
              <span>{aboutSection.infoRow[0]}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 pt-3 max-md:pt-2">
              <LuBriefcase className="w-4 h-4 text-[var(--primary-strong)] shrink-0" aria-hidden="true" />
              <span>{aboutSection.infoRow[1]}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 pt-3 max-md:pt-2">
              <LuMapPin className="w-4 h-4 text-[var(--accent-strong)] shrink-0" aria-hidden="true" />
              <span>{aboutSection.infoRow[2]}</span>
            </span>
          </div>

          {/* Count-Up Stats Strip (2 columns on mobile <= 767px) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 max-md:gap-2.5 gap-3">
            {portfolioStats.map((stat) => {
              const statPalette = HIGHLIGHT_STYLES[stat.accentKey] || HIGHLIGHT_STYLES.backend
              return (
                <Card
                  key={stat.id}
                  className="p-4 max-md:p-3 max-md:rounded-2xl min-w-0 text-left"
                  style={{
                    backgroundImage: statPalette.cardBg,
                    borderColor: statPalette.border,
                  }}
                >
                  <div
                    className="font-heading text-2xl sm:text-3xl max-md:text-xl font-extrabold tracking-tight tabular-nums"
                    style={{ color: statPalette.text }}
                  >
                    <Counter target={stat.value} suffix={stat.suffix} duration={1500} />
                  </div>
                  <p className="font-mono text-[10px] max-md:text-[11px] uppercase tracking-[0.14em] max-md:tracking-[0.06em] text-text-muted mt-1">
                    {stat.label}
                  </p>
                </Card>
              )
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap max-md:grid max-md:grid-cols-2 items-center gap-3 max-md:gap-2.5 pt-1">
            <Button
              href={profile.resumePath}
              download={profile.resumeFileName || 'Fenil_Rami_Resume_Updated.pdf'}
              variant="primary"
              size="md"
              leftIcon={<LuFileDown className="w-4 h-4" aria-hidden="true" />}
              aria-label="Download Resume (PDF)"
              className="max-md:!px-3 max-md:text-xs"
            >
              Download Resume
            </Button>

            <Button
              variant="secondary"
              size="md"
              onClick={() => scrollToSection('contact')}
              leftIcon={<LuMail className="w-4 h-4 text-[var(--primary-strong)]" aria-hidden="true" />}
              className="max-md:!px-3 max-md:text-xs"
            >
              Contact me
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
