import React from 'react'
import clsx from 'clsx'

const ACCENT_CHIP_STYLES = {
  backend: {
    backgroundColor: 'var(--primary-soft)',
    borderColor: 'var(--primary-border)',
    color: 'var(--primary-strong)',
  },
  frontend: {
    backgroundColor: 'var(--primary-soft)',
    borderColor: 'var(--primary-border)',
    color: 'var(--primary-strong)',
  },
  erp: {
    backgroundColor: 'var(--cream)',
    borderColor: 'var(--cream-border)',
    color: 'var(--text)',
  },
  ai: {
    backgroundColor: 'var(--accent-soft)',
    borderColor: 'var(--accent-border)',
    color: 'var(--accent-strong)',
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
        <span className="ml-1 text-[10px] uppercase tracking-wider text-text-muted border-l border-border pl-1.5 font-sans">
          {level}
        </span>
      )}
    </span>
  )
}
