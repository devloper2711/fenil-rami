import React from 'react'
import { Link } from 'react-router-dom'
import { LuArrowRight, LuArrowUpRight, LuLock } from 'react-icons/lu'
import { projects } from '../../data/content'
import { Container } from '../ui/Container'
import { Card } from '../ui/Card'
import { Chip } from '../ui/Chip'
import { Button } from '../ui/Button'
import { Counter } from '../ui/Counter'
import { RevealHeading } from '../ui/RevealHeading'
import { ProjectHorizontalRow } from '../ui/ProjectHorizontalRow'

export function FeaturedWorkSection() {
  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <div id="projects" className="relative">
      {/* Main Focus: Header + 2 Large Featured Cards First */}
      <section aria-labelledby="projects-heading" className="pt-16 md:pt-24 max-md:pt-10 pb-8 max-md:pb-4 relative">
        <Container>
          <div className="mb-10 md:mb-12 max-md:mb-6 flex flex-col md:flex-row md:items-end justify-between gap-6 max-md:gap-4">
            <div className="max-w-2xl">
              <p
                className="font-mono text-[11px] uppercase tracking-[0.22em] mb-3 font-semibold"
                style={{ color: 'var(--primary-strong)' }}
              >
                Selected Projects
              </p>
              <RevealHeading
                as="h2"
                id="projects-heading"
                className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-text leading-[1.1]"
              >
                Featured work &amp; active builds.
              </RevealHeading>
              <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed">
                Two core multi-module platforms currently in focus, followed by production backends, full-stack apps, and client builds.
              </p>
            </div>

            <div className="shrink-0">
              <Button
                to="/projects"
                variant="secondary"
                size="sm"
                rightIcon={<LuArrowRight className="w-4 h-4" aria-hidden="true" />}
              >
                View all projects (<Counter target={projects.length} duration={1300} />)
              </Button>
            </div>
          </div>

          {/* Two Large Featured Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-md:gap-4">
            {featuredProjects.map((project) => (
              <Card
                  key={project.slug}
                  as="article"
                  className="group p-6 sm:p-8 max-md:p-4 max-md:rounded-2xl flex flex-col justify-between bg-surface border border-border"
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    className="flex flex-col justify-between h-full text-left focus-visible:outline-none"
                  >
                    <div>
                      {/* Screenshot Frame when real capture exists; clean architectural header otherwise */}
                      {project.screenshot ? (
                        <div className="mb-6 max-md:mb-4 rounded-2xl max-md:rounded-xl overflow-hidden border border-border bg-surface-2 aspect-[16/9]">
                          <img
                            src={project.screenshot}
                            srcSet={
                              project.screenshot.endsWith('.webp')
                                ? `${project.screenshot.replace('.webp', '-mobile.webp')} 720w, ${project.screenshot} 1440w`
                                : undefined
                            }
                            sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1023px) 92vw, 560px"
                            width={1440}
                            height={900}
                            alt={`${project.title} preview`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      ) : (
                        <div className="mb-6 max-md:mb-4 rounded-2xl max-md:rounded-xl border border-border bg-surface-2 p-5 max-md:p-3.5 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3.5">
                            <span
                              className="w-12 h-12 rounded-xl border flex items-center justify-center font-heading font-extrabold text-base shrink-0"
                              style={{
                                backgroundColor: 'var(--primary-soft)',
                                borderColor: 'var(--primary-border)',
                                color: 'var(--primary-strong)',
                              }}
                            >
                              {project.initial}
                            </span>
                            <div>
                              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                                {project.doors?.join(' · ')}
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text mt-0.5">
                                {project.privacyNote && (
                                  <LuLock className="w-3.5 h-3.5 text-[var(--primary-strong)]" aria-hidden="true" />
                                )}
                                Multi-Module Architecture
                              </span>
                            </div>
                          </div>

                          <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-surface border border-border text-text-muted tabular-nums">
                            {project.contributions?.length || 0} deliverables
                          </span>
                        </div>
                      )}

                      {/* Status + Badge Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span
                          className="font-mono text-[11px] uppercase tracking-[0.16em] font-semibold"
                          style={{ color: 'var(--primary-strong)' }}
                        >
                          {project.role}
                        </span>

                        {project.badge && (
                          <span
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[10px] uppercase tracking-[0.14em] font-semibold"
                            style={{
                              backgroundColor: 'var(--surface-2)',
                              borderColor: 'var(--accent-border)',
                              color: 'var(--text)',
                            }}
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: 'var(--accent)' }}
                              aria-hidden="true"
                            />
                            {project.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="font-heading text-2xl sm:text-[1.75rem] max-md:text-lg font-bold text-text group-hover:text-[var(--primary-strong)] transition-colors leading-tight mb-3 max-md:mb-2">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base max-md:text-xs text-text-muted leading-relaxed mb-6 max-md:mb-4">
                        {project.oneLiner}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.stack.map((tech) => (
                          <Chip key={tech} size="sm">
                            {tech}
                          </Chip>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
                        <span
                          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold"
                          style={{ color: 'var(--primary-strong)' }}
                        >
                          <span>Inspect case study</span>
                          <LuArrowUpRight
                            className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="font-mono text-[11px] text-text-muted tabular-nums">
                          {project.stack.length} stack tools
                        </span>
                      </div>
                    </div>
                  </Link>
                </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Scroll-Driven Horizontal Track for Remaining Projects */}
      <ProjectHorizontalRow
        id="other-projects"
        eyebrow="More Projects &amp; Modules"
        eyebrowColor="var(--primary-strong)"
        title="Built across backend, web &amp; client workflows."
        description="Scroll sideways to browse the university backend, Django builds, this portfolio, and client frontends."
        projects={otherProjects}
        showViewAllCard={true}
      />
    </div>
  )
}
