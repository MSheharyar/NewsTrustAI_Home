import { AlertTriangle, HelpCircle, ShieldCheck, Split } from 'lucide-react'

import { cn } from '@/lib/utils'

export type Verdict = 'real' | 'fake' | 'mixed' | 'unverified'

/**
 * The design system lists "color-only indicators" as an anti-pattern, so every
 * verdict carries an icon and a text label as well as its colour. Colours are
 * the same four used on the app's result screen.
 */
export const VERDICTS = {
  real: {
    label: 'Verified',
    icon: ShieldCheck,
    color: 'var(--color-verdict-real)',
    blurb: 'Corroborated by trusted sources in the corpus.',
  },
  fake: {
    label: 'Fake / Misleading',
    icon: AlertTriangle,
    color: 'var(--color-verdict-fake)',
    blurb: 'Contradicted by evidence, or flagged by the classifier.',
  },
  mixed: {
    label: 'Disputed',
    icon: Split,
    color: 'var(--color-verdict-mixed)',
    blurb: 'Sources disagree, or the models disagree with each other.',
  },
  unverified: {
    label: 'Unverified',
    icon: HelpCircle,
    color: 'var(--color-verdict-unverified)',
    blurb: 'No supporting evidence found — not the same as false.',
  },
} as const satisfies Record<
  Verdict,
  { label: string; icon: typeof ShieldCheck; color: string; blurb: string }
>

export function VerdictBadge({
  verdict,
  className,
}: {
  verdict: Verdict
  className?: string
}) {
  const v = VERDICTS[verdict]
  const Icon = v.icon
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
        className,
      )}
      style={{
        color: v.color,
        backgroundColor: `color-mix(in oklab, ${v.color} 12%, transparent)`,
        border: `1px solid color-mix(in oklab, ${v.color} 32%, transparent)`,
      }}
    >
      <Icon aria-hidden className="size-3.5" />
      {v.label}
    </span>
  )
}
