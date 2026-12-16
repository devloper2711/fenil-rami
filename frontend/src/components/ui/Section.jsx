import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import clsx from 'clsx'
import { Container } from './Container'
import { RevealHeading } from './RevealHeading'
import { sectionRevealVariants } from '../../lib/motion'

export function Section({
  id,
  eyebrow,
  eyebrowColor,
  title,
  description,
  children,
  className = '',
  containerClassName = '',
  animate = true,
  headerAction = null,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()
  const headingId = id ? `${id}-heading` : undefined

  const headerContent = (eyebrow || title || description) && (
    <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div className="max-w-2xl">
        {eyebrow && (
          <p
            className="font-mono text-[11px] uppercase tracking-[0.22em] mb-3 font-semibold"
            style={{ color: eyebrowColor || 'var(--primary-strong)' }}
          >
            {eyebrow}
          </p>
        )}
        {title && (
          <RevealHeading
            as="h2"
            id={headingId}
            className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-text leading-[1.1]"
          >
            {title}
          </RevealHeading>
        )}
        {description && (
          <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {headerAction && <div className="shrink-0">{headerAction}</div>}
    </div>
  )

  const sectionContent = (
    <Container className={containerClassName}>
      {headerContent}
      {children}
    </Container>
  )

  if (!animate || shouldReduceMotion) {
    return (
      <section
        id={id}
        aria-labelledby={headingId}
        className={clsx('py-20 md:py-28 relative', className)}
        {...props}
      >
        {sectionContent}
      </section>
    )
  }

  return (
    <motion.section
      id={id}
      aria-labelledby={headingId}
      className={clsx('py-16 md:py-24 relative', className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={sectionRevealVariants}
      {...props}
    >
      {sectionContent}
    </motion.section>
  )
}
