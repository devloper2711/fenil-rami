import React, { useState, useRef, useCallback, useEffect } from 'react'
import { LuArrowRight, LuCheck } from 'react-icons/lu'
import clsx from 'clsx'

/**
 * Accessible pill slider supporting pointer drag, click-to-trigger, and keyboard navigation.
 */
export function PillSlider({
  label = 'slide to start',
  completedLabel = 'Opening...',
  icon = null,
  onComplete,
  accentColor = 'var(--primary)',
  className = '',
}) {
  const [value, setValue] = useState(0)
  const [triggered, setTriggered] = useState(false)
  const [rippleActive, setRippleActive] = useState(false)
  const [magOffset, setMagOffset] = useState({ x: 0, y: 0 })
  const [trackTravel, setTrackTravel] = useState(226)
  const trackRef = useRef(null)
  const draggingRef = useRef(false)
  const startXRef = useRef(0)

  useEffect(() => {
    const el = trackRef.current
    if (!el || typeof window === 'undefined') return
    const knobAndPadding = 56 // 48px knob + 8px horizontal padding
    const updateFromWidth = (w) => {
      if (w > 0) setTrackTravel(Math.max(120, w - knobAndPadding))
    }
    if (typeof window.ResizeObserver !== 'undefined') {
      const obs = new window.ResizeObserver((entries) => {
        const w = entries[0]?.contentRect?.width
        if (w) updateFromWidth(w)
      })
      obs.observe(el)
      return () => obs.disconnect()
    }
    const raf = window.requestAnimationFrame(() => updateFromWidth(el.offsetWidth))
    const onResize = () => updateFromWidth(el.offsetWidth)
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const triggerAction = useCallback(() => {
    if (triggered) return
    setValue(100)
    setTriggered(true)
    setRippleActive(true)
    if (typeof onComplete === 'function') {
      onComplete()
    }
    setTimeout(() => {
      setRippleActive(false)
    }, 650)
    setTimeout(() => {
      setValue(0)
      setTriggered(false)
    }, 900)
  }, [onComplete, triggered])

  const updateFromClientX = useCallback((clientX) => {
    const track = trackRef.current
    if (!track) return 0
    const rect = track.getBoundingClientRect()
    const knobWidth = 48
    const usable = Math.max(rect.width - knobWidth - 8, 1)
    const raw = ((clientX - rect.left - knobWidth / 2 - 4) / usable) * 100
    const clamped = Math.max(0, Math.min(100, raw))
    setValue(clamped)
    return clamped
  }, [])

  const handlePointerDown = (e) => {
    if (triggered) return
    draggingRef.current = true
    startXRef.current = e.clientX
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (!draggingRef.current) {
      if (
        typeof window !== 'undefined' &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
        window.matchMedia('(pointer: fine)').matches &&
        trackRef.current
      ) {
        const rect = trackRef.current.getBoundingClientRect()
        const mx = ((e.clientX - rect.left) / rect.width - 0.5) * 8
        const my = ((e.clientY - rect.top) / rect.height - 0.5) * 6
        setMagOffset({ x: mx, y: my })
      }
      return
    }
    if (triggered) return
    const pct = updateFromClientX(e.clientX)
    if (pct >= 84) {
      draggingRef.current = false
      triggerAction()
    }
  }

  const handlePointerUp = (e) => {
    if (!draggingRef.current) return
    draggingRef.current = false
    const moved = Math.abs(e.clientX - startXRef.current)
    if (moved < 6) {
      triggerAction()
      return
    }
    if (value >= 84) {
      triggerAction()
    } else {
      setValue(0)
    }
  }

  const handleRangeChange = (e) => {
    const next = Number(e.target.value)
    setValue(next)
    if (next >= 84) {
      triggerAction()
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      triggerAction()
    }
  }

  return (
    <div
      ref={trackRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        setMagOffset({ x: 0, y: 0 })
      }}
      onPointerCancel={() => {
        draggingRef.current = false
        setMagOffset({ x: 0, y: 0 })
        if (!triggered) setValue(0)
      }}
      style={
        magOffset.x !== 0 || magOffset.y !== 0
          ? { transform: `translate3d(${magOffset.x.toFixed(1)}px, ${magOffset.y.toFixed(1)}px, 0)` }
          : undefined
      }
      className={clsx(
        'relative inline-flex items-center w-full sm:w-[290px] h-14 p-1 rounded-full select-none touch-none cursor-pointer overflow-hidden',
        'bg-surface border border-border hover:border-[var(--primary-border)] theme-transition shadow-sm will-change-transform transition-transform duration-200',
        className
      )}
    >
      {/* Success ripple */}
      {rippleActive && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full animate-ping opacity-45"
          style={{ backgroundColor: accentColor }}
        />
      )}
      {/* Progress fill */}
      <div
        aria-hidden="true"
        className="absolute inset-y-1 left-1 rounded-full pointer-events-none transition-[width] duration-75 opacity-20"
        style={{
          width: `calc(${value}% * 0.8 + 48px)`,
          backgroundColor: accentColor,
        }}
      />

      {/* Center prompt label */}
      <span
        aria-hidden="true"
        className="relative z-10 w-full text-center pl-10 pr-4 font-mono text-xs uppercase tracking-[0.18em] text-text-muted transition-opacity duration-150 pointer-events-none"
        style={{ opacity: Math.max(0.3, 1 - value / 110) }}
      >
        {triggered ? completedLabel : label}
      </span>

      {/* Visual draggable knob in primary color */}
      <div
        aria-hidden="true"
        className="absolute left-1 top-1 w-12 h-12 rounded-full flex items-center justify-center pointer-events-none bg-[var(--primary)] text-[var(--primary-text)] shadow-sm transition-transform duration-150 ease-out will-change-transform"
        style={{
          transform: `translate3d(${((value / 100) * trackTravel).toFixed(1)}px, 0, 0)`,
        }}
      >
        {triggered ? (
          <LuCheck className="w-5 h-5" />
        ) : (
          icon || <LuArrowRight className="w-5 h-5" />
        )}
      </div>

      {/* Native range input for keyboard & screen-reader accessibility */}
      <input
        type="range"
        min={0}
        max={100}
        step={10}
        value={Math.round(value)}
        onChange={handleRangeChange}
        onKeyDown={handleKeyDown}
        aria-label={label}
        aria-valuetext={triggered ? completedLabel : `Slide or press Enter to ${label}`}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20 m-0"
      />
    </div>
  )
}
