import {
  BarChart3,
  FileText,
  Link2,
  MessageSquare,
  ScanText,
  TrendingUp,
} from 'lucide-react'

import { Container, Reveal, Section, SectionHeading } from '@/components/ui/section'
import { features } from '@/data/project'

const ICONS = {
  FileText,
  Link2,
  ScanText,
  MessageSquare,
  TrendingUp,
  BarChart3,
} as const

export function Features() {
  return (
    <Section id="features">
      <Container>
        <SectionHeading
          align="editorial"
          eyebrow="What it does"
          title="Six things the app actually ships with"
          lead="Three ways to submit a claim, and three things that make the answer useful after you get it."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = ICONS[f.icon as keyof typeof ICONS]
            return (
              <Reveal key={f.title} delay={i * 0.05}>
                <article className="group h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 transition-colors duration-200 hover:border-brand-600/40">
                  <div className="mb-4 grid size-11 place-items-center rounded-xl bg-brand-600/10 text-brand-700 transition-colors duration-200 group-hover:bg-brand-600 group-hover:text-white dark:text-brand-400">
                    <Icon aria-hidden className="size-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
