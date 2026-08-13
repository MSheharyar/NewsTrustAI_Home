import { ArrowUpRight, Clock, ShieldCheck } from 'lucide-react'

import { Container, Reveal, Section } from '@/components/ui/section'
import corpus from '@/data/corpus-slice.json'
import { CORPUS_LABEL, RSS_FEEDS } from '@/data/project'
import { cn } from '@/lib/utils'

type Article = (typeof corpus.cards)[number]

/**
 * The corpus, shown rather than described.
 *
 * Layout deliberately mirrors a real news front page — one lead story, a
 * stacked secondary rail, then a category-filtered grid — because that is what
 * the product actually indexes. Headlines, sources, categories and timestamps
 * are genuine rows pulled from the running backend.
 *
 * No third-party photography is used. Instead each card carries the same
 * source-tinted gradient the Flutter app renders when an article has no image,
 * so the site and the app share one visual language.
 */

/** Brand-ish gradient per source, echoing the app's news cards. */
const SOURCE_TINT: Record<string, string> = {
  Dawn: 'from-[#312e81] to-[#4f46e5]',
  'BBC News': 'from-[#7f1d1d] to-[#b91c1c]',
  'BBC Urdu': 'from-[#4c1d95] to-[#7c3aed]',
  'ARY News': 'from-[#134e4a] to-[#0f766e]',
  'ARY Urdu': 'from-[#155e75] to-[#0e7490]',
  'Express News': 'from-[#14532d] to-[#15803d]',
  'Daily Times': 'from-[#1e3a5f] to-[#1565c0]',
  'Sky News': 'from-[#7c2d12] to-[#c2410c]',
}

const CATEGORY_TONE: Record<string, string> = {
  Politics: 'text-[#c2410c] bg-[#c2410c]/10 border-[#c2410c]/25',
  World: 'text-[#1565c0] bg-[#1565c0]/10 border-[#1565c0]/25',
  Sports: 'text-[#15803d] bg-[#15803d]/10 border-[#15803d]/25',
  Business: 'text-[#a16207] bg-[#a16207]/10 border-[#a16207]/25',
  Technology: 'text-[#0e7490] bg-[#0e7490]/10 border-[#0e7490]/25',
  Entertainment: 'text-[#7c3aed] bg-[#7c3aed]/10 border-[#7c3aed]/25',
  Health: 'text-[#be123c] bg-[#be123c]/10 border-[#be123c]/25',
  General: 'text-[var(--fg-subtle)] bg-[var(--bg-sunken)] border-[var(--border)]',
}

function tint(source: string) {
  return SOURCE_TINT[source] ?? 'from-[#1e3a5f] to-[#1565c0]'
}

function ago(iso: string) {
  if (!iso) return ''
  const then = new Date(iso).getTime()
  if (Number.isNaN(then)) return ''
  const mins = Math.max(1, Math.round((Date.now() - then) / 60000))
  if (mins < 60) return `${mins} min ago`
  const hrs = Math.round(mins / 60)
  if (hrs < 24) return `${hrs} hr ago`
  return `${Math.round(hrs / 24)} d ago`
}

function CategoryChip({ category }: { category: string }) {
  return (
    <span
      className={cn(
        'inline-block rounded border px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider',
        CATEGORY_TONE[category] ?? CATEGORY_TONE.General,
      )}
    >
      {category}
    </span>
  )
}

function Headline({
  a,
  className,
}: {
  a: Article
  className?: string
}) {
  return (
    <h3
      lang={a.language}
      dir={a.language === 'ur' ? 'rtl' : 'ltr'}
      className={cn('font-display font-semibold leading-snug', className)}
    >
      {a.title}
    </h3>
  )
}

function Meta({ a }: { a: Article }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-subtle">
      <span className="font-semibold text-[var(--fg-muted)]">{a.source}</span>
      <span aria-hidden>·</span>
      <span className="inline-flex items-center gap-1">
        <Clock aria-hidden className="size-3" />
        {ago(a.publishedAt)}
      </span>
      {a.language === 'ur' ? (
        <>
          <span aria-hidden>·</span>
          <span>Urdu</span>
        </>
      ) : null}
    </div>
  )
}

export function LiveCorpus() {
  const [lead, ...rest] = corpus.cards
  const rail = rest.slice(0, 3)
  const grid = rest.slice(3, 8)

  return (
    <Section id="corpus" className="py-16 sm:py-20">
      <Container>
        {/* Editorial masthead — left aligned, with a rule, not a centered stack */}
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--fg)] pb-3">
            <div>
              <p className="mb-1 font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-verdict-fake)]">
                Inside the index
              </p>
              <h2 className="text-2xl font-bold sm:text-3xl">
                This is what it checks against
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              A real slice of the corpus: {CORPUS_LABEL} articles from{' '}
              {RSS_FEEDS} feeds in English and Urdu, re-indexed every 30 minutes.
              Every claim is matched against this.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
          {/* Lead story — headline sits ON the panel, the way a news front page
              runs cover text over the photo. Keeps the tile from reading as an
              empty coloured rectangle. */}
          <Reveal>
            <article
              className={cn(
                'relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-xl bg-gradient-to-br p-6',
                tint(lead.source),
              )}
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.13]"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
                  backgroundSize: '18px 18px',
                }}
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/70 to-transparent"
              />

              <span className="absolute left-6 top-6 rounded bg-white/15 px-2 py-1 font-display text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                {lead.source}
              </span>

              <div className="relative">
                <div className="mb-2.5 flex items-center gap-2">
                  <span className="inline-block rounded border border-white/30 bg-white/15 px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-white">
                    {lead.category}
                  </span>
                  <span className="font-display text-[10px] font-bold uppercase tracking-wider text-white/70">
                    Lead story
                  </span>
                </div>
                <Headline a={lead} className="text-xl text-white sm:text-2xl" />
                <div className="mt-3 flex flex-wrap items-center gap-x-2.5 text-[11px] text-white/75">
                  <span className="font-semibold">{lead.source}</span>
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock aria-hidden className="size-3" />
                    {ago(lead.publishedAt)}
                  </span>
                  {lead.language === 'ur' ? (
                    <>
                      <span aria-hidden>·</span>
                      <span>Urdu</span>
                    </>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>

          {/* Secondary rail */}
          <div className="flex flex-col divide-y divide-[var(--border-subtle)]">
            {rail.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06}>
                <article className="flex gap-4 py-4 first:pt-0">
                  <div
                    className={cn(
                      'grid size-20 shrink-0 place-items-center rounded-lg bg-gradient-to-br',
                      tint(a.source),
                    )}
                  >
                    <span className="px-1 text-center font-display text-[9px] font-bold uppercase leading-tight tracking-wider text-white/90">
                      {a.source}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="mb-1.5">
                      <CategoryChip category={a.category} />
                    </div>
                    <Headline a={a} className="text-[15px]" />
                    <div className="mt-1.5">
                      <Meta a={a} />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Category pills — same seven buckets the app shows */}
        <Reveal delay={0.1}>
          <div className="scroll-x mt-12 flex gap-2 border-y border-[var(--border-subtle)] py-3">
            <span className="shrink-0 rounded-full bg-brand-600 px-3.5 py-1.5 text-xs font-semibold text-white">
              All
            </span>
            {corpus.categories.map((c) => (
              <span
                key={c}
                className="shrink-0 rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-medium text-muted"
              >
                {c}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Dense grid */}
        <div className="mt-8 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {grid.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 0.06}>
              <article className="flex h-full flex-col">
                {/* Compact colour band rather than a large empty tile: it reads
                    as a source marker, not as a missing photograph. */}
                <div
                  className={cn(
                    'mb-3 flex h-11 items-center justify-between rounded-lg bg-gradient-to-r px-3',
                    tint(a.source),
                  )}
                >
                  <span className="font-display text-[10px] font-bold uppercase tracking-wider text-white">
                    {a.source}
                  </span>
                  <span className="font-display text-[10px] font-medium text-white/70">
                    {a.domain}
                  </span>
                </div>
                <div className="mb-1.5">
                  <CategoryChip category={a.category} />
                </div>
                <Headline a={a} className="flex-1 text-[15px]" />
                <div className="mt-2">
                  <Meta a={a} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sunken)] px-5 py-4">
            <p className="flex items-center gap-2.5 text-sm text-muted">
              <ShieldCheck
                aria-hidden
                className="size-4 shrink-0 text-[var(--color-verdict-real)]"
              />
              Every headline above is a row the verifier can match a claim
              against — with the source, date and language it was filed in.
            </p>
            <a
              href="#how"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
            >
              See how a claim is matched
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
