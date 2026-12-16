import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'

/**
 * In-memory module-level flag:
 * - Resets on every full page load / refresh / hard refresh.
 * - Set to true ONLY after the intro completes/skips, preventing replay during in-app navigation.
 */
let introPlayedInMemory = false

const IntroContext = createContext({
  introDone: false,
  showIntro: true,
  finishIntro: () => {},
  markDoorsOpening: () => {},
})

function computeInitialShouldPlay() {
  if (typeof window === 'undefined') return false
  if (introPlayedInMemory) return false
  try {
    const params = new window.URLSearchParams(window.location.search)
    if (params.get('intro') === '0') {
      introPlayedInMemory = true
      return false
    }
  } catch {
    // ignore URL parsing errors
  }
  return true
}

export function IntroProvider({ children }) {
  const [showIntro, setShowIntro] = useState(computeInitialShouldPlay)
  const [introDone, setIntroDone] = useState(() => !computeInitialShouldPlay())

  const markDoorsOpening = useCallback(() => {
    introPlayedInMemory = true
    setIntroDone(true)
  }, [])

  const finishIntro = useCallback(() => {
    introPlayedInMemory = true
    setIntroDone(true)
    setShowIntro(false)
  }, [])

  // Keep page at top with manual scroll restoration while intro plays; lock scrolling until introDone
  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    if (introDone) {
      document.documentElement.style.overflow = ''
      if (window.__lenisInstance) {
        window.__lenisInstance.start()
      }
      return
    }

    window.scrollTo(0, 0)
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    if (window.__lenisInstance) {
      window.__lenisInstance.stop()
    }

    return () => {
      document.documentElement.style.overflow = prevOverflow
    }
  }, [introDone])

  // Hard 6-second failsafe so the page can never remain stuck or locked
  useEffect(() => {
    if (introDone && !showIntro) return
    const failsafe = window.setTimeout(() => {
      introPlayedInMemory = true
      setIntroDone(true)
      setShowIntro(false)
      document.documentElement.style.overflow = ''
      if (window.__lenisInstance) {
        window.__lenisInstance.start()
      }
    }, 6000)
    return () => window.clearTimeout(failsafe)
  }, [introDone, showIntro])

  return (
    <IntroContext.Provider value={{ introDone, showIntro, finishIntro, markDoorsOpening }}>
      {children}
    </IntroContext.Provider>
  )
}

export function useIntro() {
  return useContext(IntroContext)
}
