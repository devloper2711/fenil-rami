import React from 'react'
import clsx from 'clsx'

const ACCENT_CHIP_STYLES = {
  backend: {
    backgroundColor: 'var(--card-blue-soft)',
    borderColor: 'var(--card-blue-border)',
    color: 'var(--card-blue-ink)',
  },
  blue: {
    backgroundColor: 'var(--card-blue-soft)',
    borderColor: 'var(--card-blue-border)',
    color: 'var(--card-blue-ink)',
  },
  frontend: {
    backgroundColor: 'var(--card-violet-soft)',
    borderColor: 'var(--card-violet-border)',
    color: 'var(--card-violet-ink)',
  },
  violet: {
    backgroundColor: 'var(--card-violet-soft)',
    borderColor: 'var(--card-violet-border)',
    color: 'var(--card-violet-ink)',
  },
  erp: {
    backgroundColor: 'var(--card-emerald-soft)',
    borderColor: 'var(--card-emerald-border)',
    color: 'var(--card-emerald-ink)',
  },
  emerald: {
    backgroundColor: 'var(--card-emerald-soft)',
    borderColor: 'var(--card-emerald-border)',
    color: 'var(--card-emerald-ink)',
  },
  ai: {
    backgroundColor: 'var(--card-coral-soft)',
    borderColor: 'var(--card-coral-border)',
    color: 'var(--card-coral-ink)',
  },
  coral: {
    backgroundColor: 'var(--card-coral-soft)',
    borderColor: 'var(--card-coral-border)',
    color: 'var(--card-coral-ink)',
  },
  amber: {
    backgroundColor: 'var(--card-amber-soft)',
    borderColor: 'var(--card-amber-border)',
    color: 'var(--card-amber-ink)',
  },
  sky: {
    backgroundColor: 'var(--card-sky-soft)',
    borderColor: 'var(--card-sky-border)',
    color: 'var(--card-sky-ink)',
  },
  rose: {
    backgroundColor: 'var(--card-rose-soft)',
    borderColor: 'var(--card-rose-border)',
    color: 'var(--card-rose-ink)',
  },
}

export function Chip({
  children,
  icon = null,
  level = null,
  accentKey = null,
  size = 'md',
  className = '',
  style,
  ...props
}) {
  const sizeClasses = {
    sm: 'text-[11px] px-2.5 max-md:px-2 py-1 gap-1.5 max-md:gap-1',
    md: 'text-xs px-3.5 max-md:px-2.5 py-1.5 gap-2 max-md:gap-1.5',
  }

  const accentStyle = accentKey ? ACCENT_CHIP_STYLES[accentKey] : null

  return (
    <span
      className={clsx(
        'inline-flex items-center font-mono rounded-full border transition-colors duration-200 max-w-full min-w-0',
        !accentStyle && 'bg-surface-2 border-border text-text',
        sizeClasses[size],
        className
      )}
      style={{ ...(accentStyle || {}), ...style }}
      {...props}
    >
      {icon && (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="md:truncate max-md:whitespace-normal max-md:text-left max-md:leading-tight font-medium">{children}</span>
      {level && (
        <span className="opacity-70 text-[10px] tracking-wider uppercase shrink-0">
          · {level}
        </span>
      )}
    </span>
  )
}
