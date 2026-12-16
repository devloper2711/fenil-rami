import React from 'react'
import { Helmet } from 'react-helmet-async'
import { LuArrowLeft, LuCompass } from 'react-icons/lu'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 — Page Not Found | Fenil Rami</title>
        <meta name="description" content="The requested page could not be found." />
      </Helmet>

      <section className="py-24 md:py-36 flex items-center justify-center">
        <Container className="text-center max-w-lg">
          <div
            className="w-20 h-20 rounded-3xl border flex items-center justify-center mx-auto mb-6"
            style={{
              backgroundColor: 'var(--primary-soft)',
              borderColor: 'var(--primary-border)',
              color: 'var(--primary-strong)',
            }}
          >
            <LuCompass className="w-10 h-10" aria-hidden="true" />
          </div>

          <p
            className="font-mono text-xs uppercase tracking-[0.22em] font-semibold mb-3"
            style={{ color: 'var(--primary-strong)' }}
          >
            404 · Route Not Found
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-text mb-4">
            Page not found
          </h1>

          <p className="text-base text-text-muted leading-relaxed mb-8">
            The page or project case study you are looking for does not exist or has been moved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              to="/"
              variant="primary"
              size="md"
              leftIcon={<LuArrowLeft className="w-4 h-4" aria-hidden="true" />}
            >
              Return home
            </Button>
            <Button to="/projects" variant="secondary" size="md">
              Browse projects
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
