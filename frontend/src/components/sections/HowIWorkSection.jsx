import React from 'react'
import {
  LuCode,
  LuLayoutGrid,
  LuShieldCheck,
  LuDatabase,
  LuLayers,
  LuGitFork,
} from 'react-icons/lu'
import { howIWork } from '../../data/content'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'

const ICON_MAP = {
  code: LuCode,
  layout: LuLayoutGrid,
  shield: LuShieldCheck,
  database: LuDatabase,
  layers: LuLayers,
  workflow: LuGitFork,
}

const CARD_PALETTES = [
  {
    ink: 'var(--card-blue-ink)',
    soft: 'var(--card-blue-soft)',
    border: 'var(--card-blue-border)',
  },
  {
    ink: 'var(--card-violet-ink)',
    soft: 'var(--card-violet-soft)',
    border: 'var(--card-violet-border)',
  },
  {
    ink: 'var(--card-emerald-ink)',
    soft: 'var(--card-emerald-soft)',
    border: 'var(--card-emerald-border)',
  },
  {
    ink: 'var(--card-amber-ink)',
    soft: 'var(--card-amber-soft)',
    border: 'var(--card-amber-border)',
  },
  {
    ink: 'var(--card-sky-ink)',
    soft: 'var(--card-sky-soft)',
    border: 'var(--card-sky-border)',
  },
  {
    ink: 'var(--card-coral-ink)',
    soft: 'var(--card-coral-soft)',
    border: 'var(--card-coral-border)',
  },
]

export function HowIWorkSection() {
  return (
    <Section
      id="how-i-work"
      eyebrow="Engineering Principles"
      eyebrowColor="var(--accent-strong)"
      title="How I work."
      description="Practical engineering standards focused on reliability, security, and understanding real-world business requirements."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 max-md:grid-cols-2 max-md:gap-2.5 lg:grid-cols-3 gap-6">
        {howIWork.map((item, idx) => {
          const IconComponent = ICON_MAP[item.icon] || LuCode
          const palette = CARD_PALETTES[idx % CARD_PALETTES.length]
          return (
            <Card
              key={item.id}
              className="p-6 sm:p-7 max-md:p-3 max-md:rounded-2xl max-md:gap-2.5 min-w-0 flex flex-col justify-between gap-5"
              style={{
                backgroundImage: `linear-gradient(155deg, ${palette.soft} 0%, var(--surface) 64%)`,
                borderColor: palette.border,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className="w-11 h-11 max-md:w-8 max-md:h-8 rounded-2xl max-md:rounded-xl border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: palette.soft,
                    borderColor: palette.border,
                    color: palette.ink,
                  }}
                >
                  <IconComponent className="w-5 h-5 max-md:w-4 max-md:h-4" aria-hidden="true" />
                </div>
                <span
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] max-md:tracking-[0.08em] px-2.5 py-0.5 rounded-full border shrink-0"
                  style={{
                    color: palette.ink,
                    backgroundColor: palette.soft,
                    borderColor: palette.border,
                  }}
                >
                  0{idx + 1}
                </span>
              </div>

              <div className="min-w-0">
                <h3 className="font-heading text-lg font-bold text-text mb-2 max-md:mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Card>
          )
        })}
      </div>
    </Section>
  )
}
