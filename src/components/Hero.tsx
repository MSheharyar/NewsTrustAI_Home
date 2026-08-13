import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

import heroShot from '@/assets/screenshots/result.png'
import { PhoneFrame } from '@/components/PhoneFrame'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/section'
import { CORPUS_LABEL, metrics } from '@/data/project'

export function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, var(--color-brand-500), transparent 70%)',
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          {/* min-w-0: without it a grid item's automatic minimum size is its
              content width, and one long unwrapped child widens the whole page. */}
          <div className="min-w-0">
            <motion.div
              {...rise(0)}
              className="mb-6 inline-flex max-w-full items-start gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-muted"
            >
              <Sparkles
                aria-hidden
                className="mt-0.5 size-3.5 shrink-0 text-brand-600 dark:text-brand-400"
              />
              <span className="min-w-0">
                Final Year Project · Bilingual misinformation detection
              </span>
            </motion.div>

            <motion.h1
              {...rise(0.06)}
              className="text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl"
            >
              Verify before
              <br />
              you{' '}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10 text-brand-600 dark:text-brand-400">
                  believe
                </span>
                <svg
                  aria-hidden
                  viewBox="0 0 240 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 z-0 h-2.5 w-full text-brand-600/25 dark:text-brand-400/30"
                >
                  <path
                    d="M2 8c60-6 178-6 236 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              {...rise(0.12)}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
            >
              A mobile app that checks a news claim against{' '}
              <strong className="font-semibold text-[var(--fg)]">
                {CORPUS_LABEL} indexed articles
              </strong>{' '}
              and tells you what the evidence actually says — in English and
              Urdu, with the reasoning shown, not hidden.
            </motion.p>

            <motion.div {...rise(0.18)} className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#how">
                  How it works <ArrowRight aria-hidden />
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href="#demo">See a real result</a>
              </Button>
            </motion.div>

            <motion.dl
              {...rise(0.24)}
              className="mt-12 grid max-w-lg grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4"
            >
              {metrics.map((m) => (
                <div key={m.label}>
                  <dt className="font-display text-2xl font-bold text-brand-700 dark:text-brand-400">
                    {m.value}
                  </dt>
                  <dd className="mt-0.5 text-xs font-medium">{m.label}</dd>
                  <dd className="mt-0.5 text-[11px] leading-snug text-subtle">
                    {m.detail}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.96, y: 20 },
                  animate: { opacity: 1, scale: 1, y: 0 },
                  transition: { duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const },
                })}
            className="min-w-0 justify-self-center"
          >
            <PhoneFrame aspect="500 / 992">
              <img
                src={heroShot}
                alt="NewsTrust AI result screen showing a verified verdict with a confidence gauge and the evidence route that produced it"
                className="size-full object-cover object-top"
              />
            </PhoneFrame>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
