import React, { useState, useMemo, lazy, Suspense } from 'react'
import { useParams, useLocation, Link, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  LuArrowLeft,
  LuArrowRight,
  LuExternalLink,
  LuCircleCheck,
  LuMonitor,
  LuLock,
} from 'react-icons/lu'
import { SiGithub } from 'react-icons/si'
import { doorAccentStyles, projects, siteMeta } from '../data/content'
import { Container } from '../components/ui/Container'
import { Card } from '../components/ui/Card'
import { Chip } from '../components/ui/Chip'
import { Button } from '../components/ui/Button'
const Lightbox = lazy(() =>
  import('../components/ui/Lightbox').then((m) => ({ default: m.Lightbox }))
)

const LEGACY_SLUG_ALIASES = {
  'ai-voice-sales-agent': 'ai-voice-sales-agent-lead-gen',
  'ai-leads-generation': 'ai-voice-sales-agent-lead-gen',
  'university-management-system': 'hr-university-website',
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const location = useLocation()
  const [imgError, setImgError] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIdx, setLightboxIdx] = useState(0)

  const resolvedSlug = LEGACY_SLUG_ALIASES[slug] || slug

  const fromDoor = location.state?.fromDoor || null
  const fromDoorTitle = location.state?.fromDoorTitle || null
  const backToDoorsHref = fromDoor ? `/doors/${fromDoor}` : '/#doors'

  const { project, nextProject } = useMemo(() => {
    const idx = projects.findIndex((p) => p.slug === resolvedSlug)
    if (idx === -1) return { project: null, nextProject: null }
    const next = projects[(idx + 1) % projects.length]
    return {
      project: projects[idx],
      nextProject: next && next.slug !== projects[idx].slug ? next : null,
    }
  }, [resolvedSlug])

  const galleryImages = useMemo(() => {
    if (!project) return []
    const list = []
    if (project.screenshot && !imgError) {
      list.push({ src: project.screenshot, alt: `${project.title} cover`, caption: project.title })
    }
    if (Array.isArray(project.gallery)) {
      project.gallery.forEach((item) => {
        if (item?.src && item.src !== project.screenshot) {
          list.push(item)
        }
      })
    }
    return list
  }, [project, imgError])

  if (!project) {
    return <Navigate to="/404" replace />
  }

  const accent = doorAccentStyles[project.accentKey] || doorAccentStyles.backend
  const badgeColor =
    project.accentKey === 'erp' ? 'var(--primary-strong)' : accent.inkVar || accent.cssVar
  const hasScreenshot = Boolean(project.screenshot) && !imgError
  const hasLiveUrl = Boolean(project.liveUrl && !project.liveUrl.includes('TODO'))
  const hasGithubUrl = Boolean(project.githubUrl && !project.githubUrl.includes('TODO'))

  return (
    <>
      <Helmet>
        <title>{project.title} | Fenil Rami</title>
        <meta name="description" content={project.oneLiner} />
        <link rel="canonical" href={`${siteMeta.url}/projects/${project.slug}`} />
        <meta property="og:title" content={`${project.title} | Fenil Rami`} />
        <meta property="og:description" content={project.oneLiner} />
        <meta property="og:url" content={`${siteMeta.url}/projects/${project.slug}`} />
        <meta property="og:image" content={siteMeta.ogImage} />
      </Helmet>

      {/* Top Back Bar */}
      <section className="pt-8 pb-4 border-b border-border">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <Button
            to={backToDoorsHref}
            variant="secondary"
            size="sm"
            leftIcon={<LuArrowLeft className="w-4 h-4" aria-hidden="true" />}
          >
            Back to the doors
          </Button>

          <Link
            to="/projects"
            className="font-mono text-xs uppercase tracking-wider text-text-muted hover:text-[var(--primary-strong)] transition-colors"
          >
            All Projects &rarr;
          </Link>
        </Container>
      </section>

      {/* Hero Header leading with role and impact */}
      <section className="py-12 md:py-16 border-b border-border">
        <Container>
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div
                className="w-14 h-14 rounded-2xl border flex items-center justify-center font-heading text-xl font-extrabold shadow-sm"
                style={{
                  backgroundColor: accent.tintVar,
                  borderColor: accent.borderVar,
                  color: badgeColor,
                }}
              >
                {project.initial}
              </div>

              <div>
                <span
                  className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold block"
                  style={{ color: badgeColor }}
                >
                  {project.role}
                </span>
                <span className="font-mono text-xs text-text-muted">
                  Rooms: {project.doors?.join(' · ')}
                </span>
              </div>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] text-text mb-5">
              {project.title}
            </h1>

            <p className="text-lg sm:text-xl text-text-muted leading-relaxed mb-7">
              {project.oneLiner}
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {project.stack.map((tech) => (
                <Chip key={tech} size="md" accentKey={project.accentKey}>
                  {tech}
                </Chip>
              ))}
            </div>

            {/* Optional Live & GitHub Buttons (hidden when empty) */}
            {(hasLiveUrl || hasGithubUrl) && (
              <div className="flex flex-wrap items-center gap-3">
                {hasLiveUrl && (
                  <Button
                    href={project.liveUrl}
                    variant="primary"
                    size="md"
                    rightIcon={<LuExternalLink className="w-4 h-4" aria-hidden="true" />}
                  >
                    Live Preview
                  </Button>
                )}
                {hasGithubUrl && (
                  <Button
                    href={project.githubUrl}
                    variant="secondary"
                    size="md"
                    leftIcon={<SiGithub className="w-4 h-4" aria-hidden="true" />}
                  >
                    View on GitHub
                  </Button>
                )}
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Laptop / Browser Mockup Frame */}
      <section className="py-12 md:py-16">
        <Container>
          <div className="rounded-[28px] bg-surface border border-border p-3 sm:p-5 shadow-md theme-transition">
            {/* Browser Top Chrome */}
            <div className="flex items-center justify-between gap-4 px-3 pb-3.5 border-b border-border">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-text-muted/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-text-muted/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-text-muted/30" />
              </div>

              <div className="px-4 py-1 rounded-full bg-surface-2 border border-border font-mono text-[11px] text-text-muted truncate max-w-xs sm:max-w-md">
                fenilrami.dev/projects/{project.slug}
              </div>

              <LuMonitor className="w-4 h-4 text-text-muted hidden sm:block" aria-hidden="true" />
            </div>

            {/* Viewport Body */}
            <div className="mt-3 rounded-2xl overflow-hidden bg-bg border border-border aspect-[16/9] flex items-center justify-center">
              {hasScreenshot ? (
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIdx(0)
                    setLightboxOpen(true)
                  }}
                  aria-label={`Open ${project.title} screenshot gallery`}
                  className="w-full h-full cursor-zoom-in focus-visible:outline-none"
                >
                  <img
                    src={project.screenshot}
                    srcSet={
                      project.screenshot.endsWith('.webp')
                        ? `${project.screenshot.replace('.webp', '-mobile.webp')} 720w, ${project.screenshot} 1440w`
                        : undefined
                    }
                    sizes="(max-width: 767px) calc(100vw - 48px), 1024px"
                    width={1440}
                    height={900}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ) : (
                <div className="w-full h-full p-6 sm:p-12 flex flex-col items-center justify-center text-center relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-75"
                    style={{
                      background: `radial-gradient(circle at center, ${accent.tintVar}, transparent 68%)`,
                    }}
                  />
                  <div className="relative z-10 max-w-md">
                    <div
                      className="w-16 h-16 rounded-2xl border flex items-center justify-center mx-auto mb-5 font-heading text-2xl font-extrabold"
                      style={{
                        backgroundColor: accent.tintVar,
                        borderColor: accent.borderVar,
                        color: badgeColor,
                      }}
                    >
                      {project.initial}
                    </div>
                    <p className="font-heading text-xl sm:text-2xl font-bold text-text mb-2">
                      {project.shortTitle || project.title}
                    </p>
                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-4">
                      {project.privacyNote ||
                        'Live screenshots will be added after project server & permission confirmation.'}
                    </p>
                    {project.privacyNote && (
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-[10px] uppercase tracking-wider font-semibold"
                        style={{
                          backgroundColor: accent.tintVar,
                          borderColor: accent.borderVar,
                          color: badgeColor,
                        }}
                      >
                        <LuLock className="w-3 h-3" aria-hidden="true" />
                        Confidential data protected
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Thumbnail Gallery Strip when multiple screens are captured */}
            {galleryImages.length > 1 && (
              <div className="mt-4 pt-4 border-t border-border">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted mb-3">
                  Screens ({galleryImages.length}) · Click any screen to expand
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {galleryImages.map((img, idx) => (
                    <button
                      key={`${img.src}-${idx}`}
                      type="button"
                      onClick={() => {
                        setLightboxIdx(idx)
                        setLightboxOpen(true)
                      }}
                      className="group relative rounded-xl overflow-hidden border border-border hover:border-[var(--primary)] bg-surface-2 aspect-[16/10] text-left transition-all"
                    >
                      <img
                        src={img.src}
                        srcSet={
                          img.src.endsWith('.webp')
                            ? `${img.src.replace('.webp', '-mobile.webp')} 720w, ${img.src} 1440w`
                            : undefined
                        }
                        sizes="(max-width: 767px) 44vw, 240px"
                        width={720}
                        height={450}
                        alt={img.alt || `${project.title} screen ${idx + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                      {img.caption && (
                        <span className="absolute inset-x-0 bottom-0 px-2.5 py-1 bg-black/70 text-[10px] font-mono text-white truncate">
                          {img.caption}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Description & Key Contributions */}
      <section className="pb-16 md:pb-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <Card hoverable={false} className="lg:col-span-6 p-7 sm:p-9">
              <p
                className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold mb-3"
                style={{ color: badgeColor }}
              >
                Overview
              </p>
              <h2 className="font-heading text-2xl font-bold text-text mb-5">
                About this system
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-text-muted leading-relaxed">
                {project.description.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Card>

            <Card
              hoverable={false}
              className="lg:col-span-6 p-7 sm:p-9 bg-[var(--cream)] border-[var(--cream-border)]"
            >
              <p
                className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold mb-3"
                style={{ color: badgeColor }}
              >
                Deliverables
              </p>
              <h2 className="font-heading text-2xl font-bold text-text mb-5">
                Key contributions
              </h2>
              <ul className="space-y-3">
                {project.contributions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-text-muted">
                    <LuCircleCheck
                      className="w-5 h-5 shrink-0 mt-0.5"
                      style={{ color: badgeColor }}
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Bottom Navigation: Back to the doors & Next project */}
          <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <Button
              to={backToDoorsHref}
              variant="secondary"
              size="md"
              leftIcon={<LuArrowLeft className="w-4 h-4" aria-hidden="true" />}
            >
              Back to the doors
            </Button>

            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                state={{ fromDoor, fromDoorTitle }}
                className="group inline-flex items-center justify-between sm:justify-end gap-4 px-6 py-3 rounded-full bg-surface border border-border hover:border-[var(--primary-border)] transition-colors"
              >
                <div className="text-left sm:text-right">
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    Next project
                  </span>
                  <span className="font-heading text-sm font-bold text-text group-hover:text-[var(--primary-strong)] transition-colors">
                    {nextProject.shortTitle || nextProject.title}
                  </span>
                </div>
                <LuArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  style={{ color: badgeColor }}
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </Container>
      </section>
      {lightboxOpen && (
        <Suspense fallback={null}>
          <Lightbox
            images={galleryImages}
            currentIndex={lightboxIdx}
            isOpen={lightboxOpen}
            onClose={() => setLightboxOpen(false)}
            onIndexChange={setLightboxIdx}
          />
        </Suspense>
      )}
    </>
  )
}
