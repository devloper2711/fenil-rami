import React, { useRef, useEffect } from 'react'
import clsx from 'clsx'

export function Card({
  children,
  as: Component = 'div',
  hoverable = true,
  className = '',
  style,
  ...props
}) {
  const cardRef = useRef(null)
  const rafRef = useRef(0)

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const canInteractiveTilt = () => {
    if (!hoverable || typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return window.matchMedia('(pointer: fine) and (hover: hover)').matches
  }

  const handlePointerMove = (e) => {
    if (!canInteractiveTilt()) return
    const el = cardRef.current
    if (!el) return

    const clientX = e.clientX
    const clientY = e.clientY

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    rafRef.current = window.requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const localX = clientX - rect.left
      const localY = clientY - rect.top
      const nx = localX / rect.width - 0.5
      const ny = localY / rect.height - 0.5

      const rotY = nx * 4.5
      const rotX = -ny * 4.5

      el.style.setProperty('--spot-x', `${localX.toFixed(1)}px`)
      el.style.setProperty('--spot-y', `${localY.toFixed(1)}px`)
      el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(0, -3px, 0)`
    })
  }

  const handlePointerLeave = () => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    const el = cardRef.current
    if (!el) return
    el.style.transform = ''
  }

  return (
    <Component
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={style}
      className={clsx(
        'rounded-card bg-surface border border-border theme-transition',
        hoverable && 'bento-card',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
