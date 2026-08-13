import { Container, Reveal, Section, SectionHeading } from '@/components/ui/section'
import { VERDICTS, VerdictBadge, type Verdict } from '@/components/ui/verdict-badge'
import { ablation, confidenceBands, sampleResults } from '@/data/project'

const ORDER: Verdict[] = ['real', 'fake', 'mixed', 'unverified']

/** LIME-style highlighting: the words that actually pushed the decision. */
const LIME_SENTENCE = [
  { w: 'NASA', weight: 0 },
  { w: 'confirmed', weight: 0.9 },
  { w: 'the', weight: 0 },
  { w: 'moon', weight: 0.4 },
  { w: 'is', weight: 0 },
  { w: 'entirely', weight: 0.75 },
  { w: 'made', weight: 0 },
  { w: 'of', weight: 0 },
  { w: 'cheddar', weight: 1 },
  { w: 'cheese', weight: 0.6 },
]

export function Explainability() {
  return (
    <Section id="explain" className="bg-[var(--bg-sunken)]">
      <Container>
        <SectionHeading
          eyebrow="Explainability"
          title="A verdict you can argue with"
          lead="A score on its own is not trustworthy — it is just a different authority to take on faith. Every result names its sources, states its confidence band, and shows which words moved the decision."
        />

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold">
                Which words drove it
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                LIME perturbs the input hundreds of times and measures what
                changes the prediction. The top five words are highlighted in the
                app.
              </p>

              <p className="mt-6 text-lg leading-loose">
                {LIME_SENTENCE.map((t, i) => (
                  <span
                    key={i}
                    className="rounded px-1 py-0.5 transition-colors"
                    style={
                      t.weight > 0
                        ? {
                            backgroundColor: `color-mix(in oklab, var(--color-verdict-fake) ${Math.round(t.weight * 30)}%, transparent)`,
                            color: 'var(--fg)',
                          }
                        : undefined
                    }
                  >
                    {t.w}{' '}
                  </span>
                ))}
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs text-subtle">
                <span className="inline-block h-2 w-16 rounded-full bg-gradient-to-r from-transparent to-[var(--color-verdict-fake)]" />
                stronger contribution to the &ldquo;fake&rdquo; signal
              </div>

              <hr className="my-7 border-[var(--border-subtle)]" />

              <h3 className="font-display text-lg font-semibold">
                What the confidence number means
              </h3>
              <dl className="mt-4 space-y-2.5">
                {confidenceBands.map((b) => (
                  <div
                    key={b.pct}
                    className="flex items-center gap-4 rounded-xl bg-[var(--bg-sunken)] px-4 py-3"
                  >
                    <dt className="font-display text-lg font-bold tabular-nums text-brand-700 dark:text-brand-400">
                      {b.pct}%
                    </dt>
                    <dd className="text-sm text-muted">{b.when}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold">Four verdicts</h3>
              <p className="mt-1.5 text-sm text-muted">
                Note the fourth. &ldquo;We found no evidence&rdquo; is a
                different statement from &ldquo;this is false&rdquo;, and the app
                never conflates them.
              </p>
              <ul className="mt-5 space-y-3">
                {ORDER.map((v) => (
                  <li
                    key={v}
                    className="rounded-xl border border-[var(--border-subtle)] p-3.5"
                  >
                    <VerdictBadge verdict={v} />
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {VERDICTS[v].blurb}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Real captured output */}
        <div id="demo" className="mt-16 scroll-mt-20">
          <Reveal>
            <h3 className="mb-2 text-center font-display text-xl font-semibold">
              Real output from the running system
            </h3>
            <p className="mx-auto mb-8 max-w-2xl text-center text-sm text-muted">
              These three results were captured from the backend during testing —
              actual verdicts and confidence scores, not mockups.
            </p>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-3">
            {sampleResults.map((r, i) => (
              <Reveal key={r.claim} delay={i * 0.07}>
                <figure className="flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
                  <VerdictBadge verdict={r.verdict} className="self-start" />
                  <blockquote className="mt-3.5 flex-1 text-sm leading-relaxed">
                    &ldquo;{r.claim}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs">
                    <span className="text-subtle">{r.note}</span>
                    <span className="font-display font-bold tabular-nums">
                      {r.confidence}%
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Ablation */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-7">
            <h3 className="font-display text-lg font-semibold">
              Why all three signals, and not just the transformer
            </h3>
            <p className="mt-1.5 text-sm text-muted">
              Removing either half of the ensemble costs accuracy. This is the
              measurement that justifies the architecture.
            </p>

            <div className="mt-6 space-y-4">
              {ablation.map((a) => (
                <div key={a.name}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-4 text-sm">
                    <span
                      className={
                        a.highlight ? 'font-semibold' : 'text-muted'
                      }
                    >
                      {a.name}
                    </span>
                    <span className="shrink-0 font-display text-sm font-bold tabular-nums">
                      {a.accuracy}%{' '}
                      <span className="font-normal text-subtle">
                        · F1 {a.f1}
                      </span>
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[var(--bg-sunken)]">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${a.accuracy}%`,
                        backgroundColor: a.highlight
                          ? 'var(--color-brand-600)'
                          : 'var(--border)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 rounded-lg bg-[var(--bg-sunken)] px-3.5 py-2.5 text-xs leading-relaxed text-subtle">
              Measured on a hand-labelled 10-claim evaluation set. A sample that
              size shows the direction of the effect, not a production-grade
              accuracy figure — expanding it is the first item of future work.
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
