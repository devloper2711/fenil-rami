import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import clsx from 'clsx'

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  to,
  href,
  onClick,
  type = 'button',
  className = '',
  leftIcon = null,
  rightIcon = null,
  magnetic = true,
  'aria-label': ariaLabel,
  ...props
}) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!magnetic || disabled) return
    if (typeof window !== 'undefined') {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      if (!window.matchMedia('(pointer: fine)').matches) return
    }
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6
    setOffset({ x, y })
  }

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  const isDownloadLink = Boolean(props.download)

  const baseClasses =
    'group inline-flex items-center justify-center whitespace-nowrap font-medium rounded-full transition-all duration-200 focus-visible:outline-none active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none select-none will-change-transform'

  const sizeClasses = {
    sm: 'text-xs px-4 py-2 min-h-[44px] gap-1.5',
    md: 'text-sm px-6 py-2.5 min-h-[44px] gap-2',
    lg: 'text-sm sm:text-base px-7 py-3.5 min-h-[48px] gap-2.5',
  }

  const variantClasses = {
    primary:
      'bg-[var(--primary)] text-[var(--primary-text)] hover:brightness-110 shadow-sm border border-transparent font-semibold',
    secondary:
      'bg-surface hover:bg-surface-2 text-text border border-border hover:border-[var(--primary-border)] shadow-sm',
    ghost:
      'bg-transparent hover:bg-surface-2 text-text-muted hover:text-text border border-transparent',
  }

  const classes = clsx(baseClasses, sizeClasses[size], variantClasses[variant], className)
  const style =
    offset.x !== 0 || offset.y !== 0
      ? { transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)` }
      : undefined

  const content = (
    <>
      {isLoading ? (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      ) : (
        leftIcon && (
          <span
            className={clsx(
              'inline-flex shrink-0 transition-transform duration-200 motion-reduce:transition-none',
              isDownloadLink && 'group-hover:translate-y-0.5 motion-reduce:group-hover:translate-y-0'
            )}
          >
            {leftIcon}
          </span>
        )
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </>
  )

  if (to) {
    return (
      <Link
        ref={ref}
        to={to}
        className={classes}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={ariaLabel}
        onClick={onClick}
        {...props}
      >
        {content}
      </Link>
    )
  }

  if (href) {
    const isExternal = href.startsWith('http')
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        aria-label={ariaLabel}
        onClick={onClick}
        {...props}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      className={classes}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={ariaLabel}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  )
}
