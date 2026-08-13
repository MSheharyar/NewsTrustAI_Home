import { Container, Reveal, Section, SectionHeading } from '@/components/ui/section'
import { engineering, techStack } from '@/data/project'

export function Engineering() {
  return (
    <Section id="engineering" className="bg-[var(--bg-sunken)]">
      <Container>
        <SectionHeading
          align="editorial"
          eyebrow="Engineering"
          title="Built to survive a live demo"
          lead="Every external dependency is assumed to fail, every expensive path is cached, and every guard has a test."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {engineering.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.05}>
              <article className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6">
                <h3 className="font-display text-base font-semibold">{e.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{e.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div id="stack" className="mt-16 scroll-mt-20">
            <h3 className="mb-8 text-center font-display text-xl font-semibold">
              Built with
            </h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {techStack.map((g) => (
                <div
                  key={g.group}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5"
                >
                  <p className="mb-3 font-display text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                    {g.group}
                  </p>
                  <ul className="space-y-1.5">
                    {g.items.map((it) => (
                      <li key={it} className="text-sm text-muted">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
