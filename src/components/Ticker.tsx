import corpus from '@/data/corpus-slice.json'

/**
 * Breaking-news style strip. The headlines are real rows from the article
 * corpus, not filler — which is the point: the page should contain news, not
 * just talk about it.
 */
export function Ticker() {
  const items = corpus.ticker
  // Duplicated once so the marquee loop has no visible seam.
  const loop = [...items, ...items]

  return (
    <div className="relative z-40 overflow-hidden border-b border-[var(--border-subtle)] bg-brand-950 text-white">
      <div className="flex items-stretch">
        <div className="z-10 flex shrink-0 items-center gap-2 bg-[var(--color-verdict-fake)] px-4 py-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-white" />
          </span>
          <span className="font-display text-[11px] font-bold uppercase tracking-widest">
            Live corpus
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <ul className="ticker-track flex w-max items-center gap-8 py-2.5 pl-6">
            {loop.map((a, i) => (
              <li
                key={`${a.title}-${i}`}
                className="flex shrink-0 items-center gap-2.5 text-[13px]"
                aria-hidden={i >= items.length}
              >
                <span className="font-display text-[10px] font-bold uppercase tracking-wider text-brand-300">
                  {a.source}
                </span>
                <span
                  lang={a.language}
                  dir={a.language === 'ur' ? 'rtl' : 'ltr'}
                  className="whitespace-nowrap text-slate-200"
                >
                  {a.title}
                </span>
                <span aria-hidden className="text-brand-500">
                  •
                </span>
              </li>
            ))}
          </ul>
          {/* fade the right edge so headlines slide out rather than clip */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-brand-950 to-transparent"
          />
        </div>
      </div>
    </div>
  )
}
