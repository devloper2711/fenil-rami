import React from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Displays a string (such as "01 / 09" or "11:42:15 AM") with crisp
 * keyframe digit ticks on each changing number — never blanking mid-transition.
 */
export function RollingText({ value = '', className = '' }) {
  const shouldReduceMotion = useReducedMotion()
  const str = String(value)

  if (shouldReduceMotion) {
    return <span className={`tabular-nums ${className}`}>{str}</span>
  }

  return (
    <span className={`inline-flex items-baseline tabular-nums whitespace-nowrap ${className}`}>
      <span className="sr-only">{str}</span>
      {str.split('').map((char, idx) => {
        const isDigit = /\d/.test(char)
        if (!isDigit) {
          return (
            <span key={`sep-${idx}`} aria-hidden="true" className="inline-block">
              {char === ' ' ? '\u00A0' : char}
            </span>
          )
        }

        return (
          <span
            key={`slot-${idx}-${char}`}
            aria-hidden="true"
            className="inline-block w-[1ch] text-center digit-tick-in"
          >
            {char}
          </span>
        )
      })}
    </span>
  )
}
