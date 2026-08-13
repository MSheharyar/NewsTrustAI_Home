import { Container } from '@/components/ui/section'

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] py-14">
      <Container>
        {/* items-start, not items-center: the team column is much taller than
            the brand column, so centring left the two blocks visibly offset. */}
        <div className="flex flex-col items-start justify-between gap-10 sm:flex-row sm:items-start">
          <div>
            {/* Matches the height of the "Project team" label opposite so both
                columns start their body text on the same line. */}
            <div className="mb-2 flex h-[15px] items-center gap-2.5">
              <img src="/logo.png" alt="" className="size-8 rounded-lg" />
              <span className="font-display text-[15px] font-bold">
                NewsTrust<span className="text-brand-600 dark:text-brand-400">AI</span>
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Verify before you believe. An AI-assisted fake-news detection
              system for Pakistan&rsquo;s bilingual news landscape.
            </p>
          </div>

          <div className="text-sm sm:text-right">
            <p className="mb-2 flex h-[15px] items-center font-display text-[10px] font-bold uppercase tracking-[0.16em] text-brand-600 dark:text-brand-400 sm:justify-end">
              Project team
            </p>
            <ul className="space-y-0.5">
              <li className="font-medium">Muhammad Abdullah Rashid</li>
              <li className="font-medium">Muhammad Arham Rafiq</li>
              <li className="font-medium">Muhammad Sheharyar Ghori</li>
              <li className="font-medium">Sheikh Muhammad Mustafa</li>
            </ul>
            <p className="mt-4 font-medium text-[var(--fg-muted)]">
              Karachi Institute of Economics and Technology
            </p>
            <p className="mt-0.5 text-subtle">Final Year Project &middot; 2025&ndash;2026</p>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--border-subtle)] pt-6 text-xs text-subtle">
          <p>
            Verdicts are produced by statistical models over a news corpus and
            are an aid to judgement, not a substitute for it. An
            &ldquo;unverified&rdquo; result means no evidence was found — not
            that a claim is false.
          </p>
        </div>
      </Container>
    </footer>
  )
}
