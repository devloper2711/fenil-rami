import React from 'react'
import {
  LuCode,
  LuLayoutGrid,
  LuShieldCheck,
  LuDatabase,
  LuLayers,
  LuGitFork,
} from 'react-icons/lu'
import { doorAccentStyles, howIWork } from '../../data/content'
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
          const accent = doorAccentStyles[item.accentKey] || doorAccentStyles.backend
          const isCream = item.accentKey === 'erp'
          const iconColor = item.accentKey === 'ai' ? 'var(--accent-strong)' : 'var(--primary-strong)'
          return (
            <Card
              key={item.id}
              className={`p-6 sm:p-7 max-md:p-3 max-md:rounded-2xl max-md:gap-2.5 min-w-0 flex flex-col justify-between gap-5 ${
                isCream ? 'bg-[var(--cream)] border-[var(--cream-border)]' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className="w-11 h-11 max-md:w-8 max-md:h-8 rounded-2xl max-md:rounded-xl border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: isCream ? 'var(--primary-soft)' : accent.tintVar,
                    borderColor: isCream ? 'var(--primary-border)' : accent.borderVar,
                    color: iconColor,
                  }}
                >
                  <IconComponent className="w-5 h-5 max-md:w-4 max-md:h-4" aria-hidden="true" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] max-md:tracking-[0.08em] text-text-muted shrink-0">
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
