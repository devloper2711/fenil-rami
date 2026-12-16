import React, { useEffect, useRef } from 'react'

/**
 * Compositor-friendly teal scroll progress indicator.
 */
export function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const supportsScrollTimeline =
      typeof window !== 'undefined' &&
      typeof window.CSS !== 'undefined' &&
      typeof window.CSS.supports === 'function' &&
      window.CSS.supports('animation-timeline', 'scroll()')

    if (supportsScrollTimeline) return

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      bar.style.transform = `scaleX(${ratio})`
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  return (
    <div
      id="scroll-progress"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-50 pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="scroll-progress-bar h-full w-full origin-left"
        style={{
          transform: 'scaleX(0)',
          backgroundColor: 'var(--primary)',
        }}
      />
    </div>
  )
}
