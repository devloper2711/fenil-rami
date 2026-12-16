import React from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { ThemeProvider } from '../context/ThemeContext'
import { IntroProvider } from '../context/IntroContext'

export function AppProviders({ children }) {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <IntroProvider>{children}</IntroProvider>
      </ThemeProvider>
    </HelmetProvider>
  )
}
