import React, { useMemo } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, useReducedMotion } from 'framer-motion'
import { LuArrowLeft, LuArrowRight } from 'react-icons/lu'
import { doors, doorAccentStyles, projects, siteMeta } from '../data/content'
import { Container } from '../components/ui/Container'
import { Chip } from '../components/ui/Chip'
import { Button } from '../components/ui/Button'
import { ProjectHorizontalRow } from '../components/ui/ProjectHorizontalRow'
import { TRANSITION_EASE } from '../lib/motion'

export default function DoorDetail() {
  const { slug } = useParams()
  const shouldReduceMotion = useReducedMotion()

  const { door, prevDoor, nextDoor, doorProjects } = useMemo(() => {
    const idx = doors.findIndex((d) => d.slug === slug)
    if (idx === -1) {
      return { door: null, prevDoor: null, nextDoor: null, doorProjects: [] }
    }
    const current = doors[idx]
    const prev = doors[(idx - 1 + doors.length) % doors.length]
    const next = doors[(idx + 1) % doors.length]
    const matched = projects.filter((p) => p.doors?.includes(current.slug))
    return {
      door: current,
      prevDoor: prev,
      nextDoor: next,
      doorProjects: matched,
    }
  }, [slug])

  if (!door) {
    return <Navigate to="/404" replace />
  }

  const accent = doorAccentStyles[door.accentKey] || doorAccentStyles.backend
  const accentColor = door.accentKey === 'erp' ? 'var(--primary-strong)' : accent.inkVar || accent.cssVar
  const MotionSection = shouldReduceMotion ? 'section' : motion.section

  return (
    <>
      <Helmet>
        <title>{door.title} | Fenil Rami</title>
        <meta name="description" content={door.description} />
        <link rel="canonical" href={`${siteMeta.url}/doors/${door.slug}`} />
        <meta property="og:title" content={`${door.title} | Fenil Rami`} />
        <meta property="og:description" content={door.description} />
        <meta property="og:url" content={`${siteMeta.url}/doors/${door.slug}`} />
        <meta property="og:image" content={siteMeta.ogImage} />
      </Helmet>

      {/* Room Header themed with door's 3-family color */}
      <MotionSection
        initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: TRANSITION_EASE }}
        className="relative py-14 sm:py-20 border-b border-border overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `radial-gradient(circle at top right, ${accent.tintVar}, transparent 62%)`,
          }}
        />

        <Container>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Button
              to="/#doors"
              variant="secondary"
              size="sm"
              leftIcon={<LuArrowLeft className="w-4 h-4" aria-hidden="true" />}
            >
              Back to the doors
            </Button>

            <span
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.2em] font-semibold border"
              style={{
                backgroundColor: accent.tintVar,
                borderColor: accent.borderVar,
                color: accentColor,
              }}
            >
              {door.nameplate}
            </span>
          </div>

          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-text mb-5">
              {door.title}
            </h1>

            <p className="text-base sm:text-xl text-text-muted leading-relaxed mb-8">
              {door.description}
            </p>

            {/* Door Skill Chips */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted mb-3">
                Core Capabilities Inside This Room
              </p>
              <div className="flex flex-wrap gap-2">
                {door.skills.map((skill) => (
                  <Chip key={skill} size="md" accentKey={door.accentKey}>
                    {skill}
                  </Chip>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </MotionSection>

      {/* Filtered Projects Row (uses 2-col mobile grid on door pages, static <=3 or pinned >3 on desktop) */}
      <ProjectHorizontalRow
        id={`door-projects-${door.slug}`}
        eyebrow={`Tagged Projects (${doorProjects.length})`}
        eyebrowColor={accentColor}
        title={`Projects in ${door.title}`}
        projects={doorProjects}
        showViewAllCard={false}
        mobileLayout="grid"
        fromDoor={door.slug}
        fromDoorTitle={door.title}
        headerAction={
          <Link
            to="/projects"
            className="font-mono text-xs uppercase tracking-wider text-text-muted hover:text-[var(--primary-strong)] transition-colors"
          >
            View all projects &rarr;
          </Link>
        }
      />

      {/* Previous / Next Door + Back to the doors */}
      <section className="pb-16">
        <Container>
          <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <Link
              to={`/doors/${prevDoor.slug}`}
              className="group inline-flex items-center gap-3 px-5 py-3 rounded-full bg-surface border border-border hover:border-[var(--primary-border)] transition-colors"
            >
              <LuArrowLeft className="w-4 h-4 text-text-muted group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-text-muted">
                  Previous Door
                </span>
                <span className="font-heading text-sm font-bold text-text">
                  {prevDoor.title}
                </span>
              </div>
            </Link>

            <Button
              to="/#doors"
              variant="primary"
              size="md"
              leftIcon={<LuArrowLeft className="w-4 h-4" aria-hidden="true" />}
            >
              Back to the doors
            </Button>

            <Link
              to={`/doors/${nextDoor.slug}`}
              className="group inline-flex items-center justify-end gap-3 px-5 py-3 rounded-full bg-surface border border-border hover:border-[var(--primary-border)] transition-colors text-right"
            >
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-text-muted">
                  Next Door
                </span>
                <span className="font-heading text-sm font-bold text-text">
                  {nextDoor.title}
                </span>
              </div>
              <LuArrowRight className="w-4 h-4 text-text-muted group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
