import React, { useEffect, useState, useRef, useCallback } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { introContent } from '../../data/content'
import { useIntro } from '../../context/IntroContext'

export function IntroScreen() {
  const { showIntro, finishIntro, markDoorsOpening } = useIntro()
  const shouldReduceMotion = useReducedMotion()

  const [fontsReady, setFontsReady] = useState(false)
  const [phase, setPhase] = useState('bg') // bg | greeting | name | hold | exit | skipping
  const skippedRef = useRef(false)

  const greetingText = introContent.introGreetings?.[0] || 'Hello'
  const firstName = introContent.introName || 'Fenil'
  const headlineWords = ["I'm", `${firstName}.`]

  const handleSkip = useCallback(() => {
    if (skippedRef.current) return
    skippedRef.current = true
    setPhase('skipping')
    markDoorsOpening()
    window.setTimeout(() => {
      finishIntro()
    }, 300)
  }, [finishIntro, markDoorsOpening])

  // Wait for document.fonts.ready (max 800ms)
  useEffect(() => {
    if (!showIntro) return
    let active = true

    const capTimer = window.setTimeout(() => {
      if (active) setFontsReady(true)
    }, 800)

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          if (active) {
            window.clearTimeout(capTimer)
            setFontsReady(true)
          }
        })
        .catch(() => {
          if (active) setFontsReady(true)
        })
    } else {
      window.clearTimeout(capTimer)
      setFontsReady(true)
    }

    return () => {
      active = false
      window.clearTimeout(capTimer)
    }
  }, [showIntro])

  // StrictMode-idempotent intro sequence (~4.1s total)
  useEffect(() => {
    if (!showIntro || !fontsReady || skippedRef.current) return

    if (shouldReduceMotion) {
      setPhase('name')
      const tFadeOut = window.setTimeout(() => {
        setPhase('skipping')
        markDoorsOpening()
      }, 2800)
      const tDone = window.setTimeout(() => {
        finishIntro()
      }, 3150)
      return () => {
        window.clearTimeout(tFadeOut)
        window.clearTimeout(tDone)
      }
    }

    const timers = []

    // 0.25s: clean "Hello" opener
    timers.push(window.setTimeout(() => setPhase('greeting'), 250))

    // 0.95s: mask-reveal "I'm Fenil." + tagline + role
    timers.push(window.setTimeout(() => setPhase('name'), 950))

    // 1.95s: subtle scale hold (1.00 -> 1.04)
    timers.push(window.setTimeout(() => setPhase('hold'), 1950))

    // 3.35s: lift/fade text & open split doors
    timers.push(window.setTimeout(() => setPhase('exit'), 3350))

    // 3.7s: reveal underlying site with side-slide entrances
    timers.push(window.setTimeout(() => markDoorsOpening(), 3700))

    // 4.1s: unmount overlay
    timers.push(window.setTimeout(() => finishIntro(), 4100))

    return () => {
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [showIntro, fontsReady, shouldReduceMotion, markDoorsOpening, finishIntro])

  // Skip on Esc or any key
  useEffect(() => {
    if (!showIntro) return
    const onKeyDown = () => {
      handleSkip()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [showIntro, handleSkip])

  if (!showIntro) return null

  const isExit = phase === 'exit'
  const isSkipping = phase === 'skipping'
  const showGreeting = phase === 'greeting'
  const showNameBlock =
    phase === 'name' || phase === 'hold' || isExit || (shouldReduceMotion && isSkipping)

  let runningCharIdx = 0

  return (
    <div
      aria-hidden="true"
      onClick={handleSkip}
      className="fixed inset-0 h-[100dvh] z-[100] cursor-pointer select-none overflow-hidden px-4"
    >
      {/* Left Split Door (plain theme background, zero lines) */}
      <motion.div
        initial={{ x: '0%', opacity: 0 }}
        animate={
          isSkipping
            ? { opacity: 0 }
            : isExit
            ? { x: '-100%', opacity: 1 }
            : { x: '0%', opacity: 1 }
        }
        transition={
          isSkipping
            ? { duration: 0.3, ease: 'easeOut' }
            : isExit
            ? { duration: 0.7, ease: [0.65, 0, 0.35, 1] }
            : { duration: 0.25, ease: 'easeOut' }
        }
        className="absolute inset-y-0 left-0 w-1/2 bg-[var(--bg)]"
      />

      {/* Right Split Door (plain theme background, zero lines) */}
      <motion.div
        initial={{ x: '0%', opacity: 0 }}
        animate={
          isSkipping
            ? { opacity: 0 }
            : isExit
            ? { x: '100%', opacity: 1 }
            : { x: '0%', opacity: 1 }
        }
        transition={
          isSkipping
            ? { duration: 0.3, ease: 'easeOut' }
            : isExit
            ? { duration: 0.7, ease: [0.65, 0, 0.35, 1] }
            : { duration: 0.25, ease: 'easeOut' }
        }
        className="absolute inset-y-0 right-0 w-1/2 bg-[var(--bg)]"
      />

      {/* Centered Content Stage */}
      <div className="relative z-10 h-full w-full flex items-center justify-center px-4 sm:px-8 text-center pointer-events-none">
        {fontsReady && (
          <>
            {/* "Hello" Greeting Phase */}
            {!shouldReduceMotion && (
              <AnimatePresence mode="wait">
                {showGreeting && (
                  <motion.div
                    key="greeting-hello"
                    initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex items-center justify-center gap-3 sm:gap-5 max-w-full"
                  >
                    <span
                      className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full shrink-0"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    <span
                      className="font-heading font-extrabold tracking-[-0.03em] leading-[1.1] whitespace-nowrap"
                      style={{
                        fontSize: 'clamp(40px, 9vw, 120px)',
                        color: 'var(--text)',
                      }}
                    >
                      {greetingText}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            )}

            {/* Name Reveal + Message + Role + Hold + Exit */}
            {showNameBlock && (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 1, scale: 1 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: isSkipping ? 0 : 1 }
                    : isExit || isSkipping
                    ? { opacity: 0, y: -20, scale: 1.04 }
                    : phase === 'hold'
                    ? { opacity: 1, y: 0, scale: 1.04 }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.35 }
                    : isExit || isSkipping
                    ? { duration: 0.38, ease: 'easeInOut' }
                    : phase === 'hold'
                    ? { duration: 1.4, ease: 'linear' }
                    : { duration: 0.25 }
                }
                className="max-w-5xl w-full flex flex-col items-center"
              >
                {/* "I'm Fenil." letter mask reveal (or "Hi, I'm Fenil." on reduced motion) */}
                <h2
                  className="font-heading font-extrabold tracking-[-0.04em] leading-[1.02] flex flex-wrap items-baseline justify-center gap-x-[0.24em] gap-y-1 max-w-full"
                  style={{
                    fontSize: 'clamp(38px, 12vw, 160px)',
                    color: 'var(--text)',
                  }}
                >
                  {(shouldReduceMotion ? ['Hi,', ...headlineWords] : headlineWords).map(
                    (word, wIdx, arr) => (
                      <span key={`${word}-${wIdx}`} className="inline-flex whitespace-nowrap">
                        {word.split('').map((char, cIdx) => {
                          const charOrder = runningCharIdx++
                          const isPeriod = wIdx === arr.length - 1 && char === '.'

                          if (shouldReduceMotion) {
                            return (
                              <span
                                key={`${wIdx}-${cIdx}`}
                                style={isPeriod ? { color: 'var(--accent)' } : undefined}
                              >
                                {char}
                              </span>
                            )
                          }

                          return (
                            <span
                              key={`${wIdx}-${cIdx}`}
                              className="inline-block overflow-hidden align-bottom"
                            >
                              <motion.span
                                initial={{ y: '108%' }}
                                animate={{ y: '0%' }}
                                transition={{
                                  duration: 0.42,
                                  delay: charOrder * 0.05,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="inline-block"
                                style={isPeriod ? { color: 'var(--accent)' } : undefined}
                              >
                                {char}
                              </motion.span>
                            </span>
                          )
                        })}
                      </span>
                    )
                  )}
                </h2>

                {/* introLine */}
                <motion.p
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 10, filter: 'blur(8px)' }
                  }
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: shouldReduceMotion ? 0.35 : 0.45,
                    delay: shouldReduceMotion ? 0.08 : 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-4 sm:mt-7 font-sans font-medium leading-snug max-w-3xl"
                  style={{
                    fontSize: 'clamp(15px, 2.4vw, 28px)',
                    color: 'var(--text)',
                  }}
                >
                  {introContent.introLine}
                </motion.p>

                {/* introRole */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.35 : 0.4,
                    delay: shouldReduceMotion ? 0.14 : 0.68,
                    ease: 'easeOut',
                  }}
                  className="mt-3 sm:mt-4 font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em]"
                  style={{ color: 'var(--primary-strong)' }}
                >
                  {introContent.introRole}
                </motion.p>
              </motion.div>
            )}
          </>
        )}
      </div>

      {/* Text-only Skip label in bottom corner */}
      <motion.button
        type="button"
        initial={{ opacity: 0.75 }}
        animate={{ opacity: isExit || isSkipping ? 0 : 0.75 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => {
          e.stopPropagation()
          handleSkip()
        }}
        tabIndex={-1}
        className="pointer-events-auto fixed bottom-6 right-6 z-20 bg-transparent border-0 p-2 font-mono text-xs uppercase tracking-[0.2em] cursor-pointer"
        style={{ color: 'var(--muted)' }}
      >
        Skip
      </motion.button>
    </div>
  )
}
