import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { flushSync } from 'react-dom'

const STORAGE_KEY = 'fenil_portfolio_theme'

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getInitialTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') {
      return stored
    }
  } catch {
    // Ignore storage access errors
  }
  return getSystemTheme()
}

function applyThemeToDOM(resolvedTheme, hasExplicitOverride) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.setAttribute('data-theme', resolvedTheme)
  if (resolvedTheme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }

  const csMeta = document.querySelector('meta[name="color-scheme"]')
  if (csMeta) {
    csMeta.setAttribute('content', hasExplicitOverride ? resolvedTheme : 'light dark')
  }

  const tcMeta = document.getElementById('theme-color-meta')
  if (tcMeta) {
    tcMeta.setAttribute('content', resolvedTheme === 'dark' ? '#0E1424' : '#F6F8FC')
  }
}

const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
  setTheme: () => {},
})

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getInitialTheme)

  useEffect(() => {
    let hasOverride = false
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      hasOverride = stored === 'light' || stored === 'dark'
    } catch {
      hasOverride = false
    }
    applyThemeToDOM(theme, hasOverride)
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')

    const handleSystemChange = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored !== 'light' && stored !== 'dark') {
          setThemeState(media.matches ? 'dark' : 'light')
        }
      } catch {
        setThemeState(media.matches ? 'dark' : 'light')
      }
    }

    const handleStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        if (e.newValue === 'light' || e.newValue === 'dark') {
          setThemeState(e.newValue)
        } else {
          setThemeState(getSystemTheme())
        }
      }
    }

    media.addEventListener('change', handleSystemChange)
    window.addEventListener('storage', handleStorage)
    return () => {
      media.removeEventListener('change', handleSystemChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  const setTheme = useCallback((nextTheme) => {
    if (nextTheme !== 'light' && nextTheme !== 'dark') return
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme)
    } catch {
      // Ignore storage write issues
    }
    setThemeState(nextTheme)
  }, [])

  const toggleTheme = useCallback(
    (event) => {
      const next = theme === 'dark' ? 'light' : 'dark'

      const commitNext = () => {
        try {
          localStorage.setItem(STORAGE_KEY, next)
        } catch {
          // Ignore storage write issues
        }
        applyThemeToDOM(next, true)
        setThemeState(next)
      }

      const canViewTransition =
        typeof document !== 'undefined' &&
        typeof document.startViewTransition === 'function' &&
        typeof window !== 'undefined' &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (!canViewTransition) {
        commitNext()
        return
      }

      let x = window.innerWidth / 2
      let y = window.innerHeight / 2
      if (event?.currentTarget && typeof event.currentTarget.getBoundingClientRect === 'function') {
        const rect = event.currentTarget.getBoundingClientRect()
        x = rect.left + rect.width / 2
        y = rect.top + rect.height / 2
      } else if (typeof event?.clientX === 'number' && typeof event?.clientY === 'number') {
        x = event.clientX
        y = event.clientY
      }

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      )

      try {
        const transition = document.startViewTransition(() => {
          flushSync(() => {
            commitNext()
          })
        })

        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 520,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pseudoElement: '::view-transition-new(root)',
              }
            )
          })
          .catch(() => {})
      } catch {
        commitNext()
      }
    },
    [theme]
  )

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
