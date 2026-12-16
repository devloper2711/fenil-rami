import React, { useEffect, useState, useRef, lazy, Suspense, startTransition } from 'react'
import { Helmet } from 'react-helmet-async'
import { siteMeta } from '../data/content'
import { HeroSection } from '../components/sections/HeroSection'
import { AboutSection } from '../components/sections/AboutSection'
import { DoorsSection } from '../components/sections/DoorsSection'

const HomeBelowFold = lazy(() => import('./HomeBelowFold'))

export default function Home() {
  const sentinelRef = useRef(null)
  const [showBelowFold, setShowBelowFold] = useState(() => {
    if (typeof window === 'undefined') return true
    if (window.innerWidth >= 768) return true
    return Boolean(window.location.hash)
  })

  useEffect(() => {
    if (showBelowFold) return undefined

    const reveal = () => {
      startTransition(() => setShowBelowFold(true))
    }

    const onScroll = () => {
      if (window.scrollY > 20) reveal()
    }

    window.addEventListener('portfolio:ensure-sections', reveal)
    window.addEventListener('hashchange', reveal)
    window.addEventListener('touchstart', reveal, { passive: true, once: true })
    window.addEventListener('pointerdown', reveal, { passive: true, once: true })
    window.addEventListener('keydown', reveal, { passive: true, once: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    let obs
    const el = sentinelRef.current
    if (el && typeof IntersectionObserver !== 'undefined') {
      obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            reveal()
            obs.disconnect()
          }
        },
        { rootMargin: '500px 0px' }
      )
      obs.observe(el)
    }

    const idleTimer = window.setTimeout(reveal, 2400)

    return () => {
      window.clearTimeout(idleTimer)
      window.removeEventListener('portfolio:ensure-sections', reveal)
      window.removeEventListener('hashchange', reveal)
      window.removeEventListener('touchstart', reveal)
      window.removeEventListener('pointerdown', reveal)
      window.removeEventListener('keydown', reveal)
      window.removeEventListener('scroll', onScroll)
      if (obs) obs.disconnect()
    }
  }, [showBelowFold])

  return (
    <>
      <Helmet>
        <title>{siteMeta.title}</title>
        <meta name="description" content={siteMeta.description} />
        <link rel="canonical" href={`${siteMeta.url}/`} />
        <meta property="og:title" content={siteMeta.title} />
        <meta property="og:description" content={siteMeta.description} />
        <meta property="og:url" content={`${siteMeta.url}/`} />
        <meta property="og:image" content={siteMeta.ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={siteMeta.title} />
        <meta name="twitter:description" content={siteMeta.description} />
        <meta name="twitter:image" content={siteMeta.ogImage} />
      </Helmet>

      {/* 1. Hero */}
      <HeroSection />

      {/* 2. About Me */}
      <AboutSection />

      {/* 3. Doors */}
      <DoorsSection />

      <div ref={sentinelRef} className="h-0 w-full overflow-hidden" aria-hidden="true" />

      {showBelowFold && (
        <Suspense fallback={null}>
          <HomeBelowFold />
        </Suspense>
      )}
    </>
  )
}
