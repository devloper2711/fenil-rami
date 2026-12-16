import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { LuSearch, LuArrowUpRight, LuArrowLeft, LuLock } from 'react-icons/lu'
import { doorAccentStyles, doors, projects, siteMeta } from '../data/content'
import { Container } from '../components/ui/Container'
import { Card } from '../components/ui/Card'
import { Chip } from '../components/ui/Chip'
import { Button } from '../components/ui/Button'

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDoor, setSelectedDoor] = useState('All')

  const filterOptions = useMemo(() => {
    return [{ slug: 'All', title: 'All' }, ...doors.map((d) => ({ slug: d.slug, title: d.title }))]
  }, [])

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      if (selectedDoor !== 'All' && !project.doors?.includes(selectedDoor)) {
        return false
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim()
        const matchTitle = project.title.toLowerCase().includes(q)
        const matchSummary = project.oneLiner.toLowerCase().includes(q)
        const matchStack = project.stack?.some((s) => s.toLowerCase().includes(q))
        return matchTitle || matchSummary || matchStack
      }
      return true
    })
  }, [selectedDoor, searchQuery])

  return (
    <>
      <Helmet>
        <title>Projects | Fenil Rami</title>
        <meta
          name="description"
          content="Explore software projects built by Fenil Rami across Python, Django, React.js, ERP systems, and HRMS workflows."
        />
        <link rel="canonical" href={`${siteMeta.url}/projects`} />
        <meta property="og:title" content="Projects | Fenil Rami" />
        <meta property="og:url" content={`${siteMeta.url}/projects`} />
        <meta property="og:image" content={siteMeta.ogImage} />
      </Helmet>

      <section className="py-14 sm:py-20 border-b border-border">
        <Container>
          <div className="mb-6">
            <Button
              to="/#doors"
              variant="secondary"
              size="sm"
              leftIcon={<LuArrowLeft className="w-4 h-4" aria-hidden="true" />}
            >
              Back to the doors
            </Button>
          </div>

          <div className="max-w-2xl">
            <p
              className="font-mono text-[11px] uppercase tracking-[0.22em] font-semibold mb-3"
              style={{ color: 'var(--primary-strong)' }}
            >
              Project Directory
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-text mb-4">
              All Projects
            </h1>
            <p className="text-base sm:text-lg text-text-muted leading-relaxed">
              Full stack applications, pharmaceutical ERP modules, Django backends, client portals, and AI workflows.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          {/* Search & Door Filter */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
            <div className="relative flex-1 max-w-md">
              <label htmlFor="project-search" className="sr-only">
                Search projects by title, summary, or technology
              </label>
              <LuSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects (e.g. Django, ERP, React, AI)..."
                className="w-full pl-11 pr-4 py-3 rounded-full bg-surface border border-border text-text placeholder:text-text-muted text-sm focus-visible:outline-none focus-visible:border-[var(--primary)] min-h-[44px]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by door">
              {filterOptions.map((opt) => {
                const active = selectedDoor === opt.slug
                return (
                  <button
                    key={opt.slug}
                    type="button"
                    onClick={() => setSelectedDoor(opt.slug)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded-full text-xs font-mono transition-colors min-h-[40px] border ${
                      active
                        ? 'bg-[var(--primary)] text-[var(--primary-text)] border-transparent font-semibold'
                        : 'bg-surface text-text-muted border-border hover:text-text hover:border-[var(--primary-border)]'
                    }`}
                  >
                    {opt.title}
                  </button>
                )
              })}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="font-heading text-xl font-bold text-text mb-2">No matching projects</p>
              <p className="text-sm text-text-muted mb-6">
                Try clearing the search query or selecting &ldquo;All&rdquo;.
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedDoor('All')
                }}
              >
                Reset filters
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-md:grid-cols-2 max-md:gap-2.5 gap-6">
              {filteredProjects.map((project) => {
                const accent = doorAccentStyles[project.accentKey] || doorAccentStyles.backend
                const badgeColor =
                  project.accentKey === 'erp' ? 'var(--primary-strong)' : accent.inkVar || accent.cssVar
                return (
                  <Card
                    key={project.slug}
                    as="article"
                    className={`group p-6 max-md:p-3 max-md:rounded-2xl flex flex-col justify-between min-w-0 ${
                      project.featured ? 'max-md:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 max-md:gap-1.5 mb-4 max-md:mb-2">
                        <div
                          className="w-11 h-11 max-md:w-8 max-md:h-8 rounded-xl max-md:rounded-lg border flex items-center justify-center font-heading font-extrabold text-sm max-md:text-xs shrink-0"
                          style={{
                            backgroundColor: accent.tintVar,
                            borderColor: accent.borderVar,
                            color: badgeColor,
                          }}
                        >
                          {project.initial}
                        </div>
                        <div className="flex items-center gap-2 max-md:gap-1 flex-wrap justify-end">
                          {project.badge && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-2 border border-[var(--accent-border)] font-mono text-[10px] max-md:text-[11px] uppercase tracking-wider font-semibold text-text">
                              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} aria-hidden="true" />
                              {project.badge}
                            </span>
                          )}
                          <span className="font-mono text-[10px] max-md:hidden uppercase tracking-widest text-text-muted">
                            {project.doors?.join(' · ')}
                          </span>
                        </div>
                      </div>

                      <p
                        className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold mb-1.5 max-md:mb-1"
                        style={{ color: badgeColor }}
                      >
                        {project.role}
                      </p>
                      <h2 className="font-heading text-xl max-md:text-sm font-bold text-text group-hover:text-[var(--primary-strong)] transition-colors mb-2.5 max-md:mb-1.5 leading-snug">
                        <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                      </h2>

                      <p className="text-sm max-md:text-[11.5px] text-text-muted leading-relaxed mb-5 max-md:mb-3">
                        {project.oneLiner}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 max-md:gap-1 mb-5 max-md:mb-3">
                        {project.stack.map((tech) => (
                          <Chip key={tech} size="sm">
                            {tech}
                          </Chip>
                        ))}
                      </div>

                      <div className="pt-4 max-md:pt-2.5 border-t border-border flex items-center justify-between">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-xs max-md:text-[11px] uppercase tracking-wider font-semibold transition-colors min-h-[36px]"
                          style={{ color: badgeColor }}
                        >
                          <span>Case study</span>
                          <LuArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        {project.privacyNote && (
                          <LuLock className="w-3.5 h-3.5 text-text-muted" aria-hidden="true" />
                        )}
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
