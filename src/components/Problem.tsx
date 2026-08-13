import { Container, Reveal, Section, SectionHeading } from '@/components/ui/section'

const POINTS = [
  {
    stat: 'Two languages',
    title: 'Misinformation here is bilingual',
    body: 'A forward arrives in Urdu script, Roman Urdu, or English — often mixing them. A tool that only reads English misses most of what actually circulates in Pakistan.',
  },
  {
    stat: 'Mostly images',
    title: 'It arrives as a screenshot',
    body: 'The typical WhatsApp forward is a picture of a headline, not a link. Anything that requires a URL cannot check the format people actually receive.',
  },
  {
    stat: 'One word changed',
    title: 'The edit is the attack',
    body: 'Real headlines get a name, a number or a date swapped. Keyword search still matches the original article and confidently returns the wrong answer.',
  },
]

export function Problem() {
  return (
    <Section id="problem">
      <Container>
        <SectionHeading
          eyebrow="The problem"
          title="Why a search box is not a fact-checker"
          lead="Every shortcut that makes verification easy also makes it wrong in a specific, predictable way. The pipeline is built around those three failure modes."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6">
                <p className="mb-4 inline-block rounded-full bg-[var(--color-verdict-fake)]/10 px-3 py-1 font-display text-xs font-semibold text-[var(--color-verdict-fake)]">
                  {p.stat}
                </p>
                <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <blockquote className="mx-auto mt-14 max-w-3xl rounded-2xl border-l-4 border-brand-600 bg-[var(--bg-sunken)] px-6 py-5">
            <p className="text-[15px] leading-relaxed">
              So the system never answers from a single signal. It retrieves
              evidence, tests whether that evidence actually{' '}
              <em>entails</em> the claim, checks that no key fact has been
              swapped, and only then lets a classifier weigh in — and it says{' '}
              <strong>unverified</strong> rather than guessing.
            </p>
          </blockquote>
        </Reveal>
      </Container>
    </Section>
  )
}
