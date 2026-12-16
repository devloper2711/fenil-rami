import React, { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input[type="range"], summary, .bento-card, [data-cursor="interactive"]'

/**
 * Subtle dot + ring custom cursor for desktop fine pointers.
 * Uses requestAnimationFrame transform3d lerping with zero per-frame React re-renders.
 */
export function CustomCursor({ active = true }) {
  const shouldReduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)

  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || shouldReduceMotion || !active) {
      setEnabled(false)
      return
    }

    const mq = window.matchMedia('(pointer: fine) and (hover: hover) and (min-width: 768px)')
    const sync = () => setEnabled(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [shouldReduceMotion, active])

  useEffect(() => {
    if (!enabled) return

    const target = { x: -100, y: -100 }
    const ringPos = { x: -100, y: -100 }
    let visible = false
    let hovering = false
    let pressed = false
    let rafId = 0

    const updateStateClasses = () => {
      const dot = dotRef.current
      const ring = ringRef.current
      if (!dot || !ring) return
      dot.style.opacity = visible ? '1' : '0'
      ring.style.opacity = visible ? (hovering ? '0.85' : '0.45') : '0'
    }

    const handleMove = (e) => {
      target.x = e.clientX
      target.y = e.clientY
      if (!visible) {
        visible = true
        ringPos.x = target.x
        ringPos.y = target.y
        updateStateClasses()
      }
      const el = e.target
      const nextHover = Boolean(el && typeof el.closest === 'function' && el.closest(INTERACTIVE_SELECTOR))
      if (nextHover !== hovering) {
        hovering = nextHover
        updateStateClasses()
      }
    }

    const handleDown = () => {
      pressed = true
    }
    const handleUp = () => {
      pressed = false
    }
    const handleLeave = () => {
      visible = false
      updateStateClasses()
    }

    const loop = () => {
      ringPos.x += (target.x - ringPos.x) * 0.18
      ringPos.y += (target.y - ringPos.y) * 0.18

      const dot = dotRef.current
      const ring = ringRef.current

      if (dot) {
        const dotScale = pressed ? 0.75 : hovering ? 1.25 : 1
        dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%) scale(${dotScale})`
      }
      if (ring) {
        const ringScale = pressed ? 0.85 : hovering ? 1.6 : 1
        ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${ringScale})`
        ring.style.borderColor = hovering ? 'var(--accent)' : 'var(--primary)'
      }

      rafId = window.requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerdown', handleDown, { passive: true })
    window.addEventListener('pointerup', handleUp, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    rafId = window.requestAnimationFrame(loop)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerdown', handleDown)
      window.removeEventListener('pointerup', handleUp)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-7 h-7 rounded-full border-[1.5px] opacity-0 transition-opacity duration-200 will-change-transform"
        style={{ borderColor: 'var(--primary)' }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full opacity-0 transition-opacity duration-150 will-change-transform"
        style={{ backgroundColor: 'var(--primary)' }}
      />
    </div>
  )
}
