import { Languages } from 'lucide-react'

import { Container, Reveal, Section, SectionHeading } from '@/components/ui/section'
import { VerdictBadge } from '@/components/ui/verdict-badge'

const SAMPLES = [
  {
    kind: 'Urdu script',
    lang: 'ur' as const,
    dir: 'rtl' as const,
    text: 'رویت ہلال کمیٹی کو وزارت مذہبی امور کی چھت پر ربیع الاول کا چاند دیکھنے سے روک دیا گیا',
    translit: 'Detected as Urdu by Unicode block ratio',
    verdict: 'real' as const,
    confidence: 78,
  },
  {
    kind: 'Roman Urdu',
    lang: 'en' as const,
    dir: 'ltr' as const,
    text: 'yeh baat nahi hai ke hukumat ne naya mansooba shuru kiya hai abhi tak',
    translit: 'Detected by lexicon — Latin characters, Urdu words',
    verdict: 'unverified' as const,
    confidence: 78,
  },
  {
    kind: 'English',
    lang: 'en' as const,
    dir: 'ltr' as const,
    text: 'Pakistan, Iran Agree to Expand Cricket Cooperation',
    translit: 'Full pipeline including NLI and LIME',
    verdict: 'real' as const,
    confidence: 91,
  },
]

export function Bilingual() {
  return (
    <Section id="bilingual">
      <Container>
        <SectionHeading
          align="editorial"
          eyebrow="Bilingual"
          title="Urdu is not an afterthought"
          lead="Detection handles Arabic-script Urdu and Roman Urdu separately, because a message typed in Latin characters is invisible to a Unicode check but is still Urdu."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {SAMPLES.map((s, i) => (
            <Reveal key={s.kind} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6">
                <div className="mb-4 flex items-center gap-2">
                  <Languages
                    aria-hidden
                    className="size-4 text-brand-600 dark:text-brand-400"
                  />
                  <span className="font-display text-xs font-semibold uppercase tracking-wider text-subtle">
                    {s.kind}
                  </span>
                </div>

                <p
                  lang={s.lang}
                  dir={s.dir}
                  className="flex-1 text-[15px] leading-relaxed"
                >
                  {s.text}
                </p>

                <p className="mt-4 text-xs text-subtle">{s.translit}</p>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5">
                  <VerdictBadge verdict={s.verdict} />
                  <span className="font-display text-sm font-bold tabular-nums">
                    {s.confidence}%
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-subtle">
            The Urdu branch is deliberately honest about its limits: it uses a
            dedicated Urdu classifier over a hosted inference API, and skips LIME
            rather than fire hundreds of remote calls to produce an explanation
            the user would wait a minute for.
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}
