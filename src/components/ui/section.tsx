import * as React from 'react'
import { useReducedMotion } from 'framer-motion'

import { cn } from '@/lib/utils'

export function Container({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mx-auto w-full max-w-6xl px-5 sm:px-8', className)}
      {...props}
    />
  )
}

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string
}

export function Section({ className, children, ...props }: SectionProps) {
  // scroll-mt clears the fixed header (nav row + live ticker)
  return (
    <section className={cn('scroll-mt-28 py-16 sm:py-24', className)} {...props}>
      {children}
    </section>
  )
}

/**
 * Scroll-reveal wrapper.
 *
 * Deliberately not framer-motion's `whileInView`: this page is shown on
 * unfamiliar hardware during an evaluation, and content that starts at
 * opacity 0 is content that can stay invisible if the observer never fires.
 * So the reveal is an enhancement with two guaranteed escapes — no
 * IntersectionObserver support, or a timeout — after which the content shows
 * regardless. Reduced motion skips the effect entirely.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  const ref = React.useRef<HTMLDivElement>(null)
  const [shown, setShown] = React.useState(false)

  React.useEffect(() => {
    if (reduce) {
      setShown(true)
      return
    }
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true)
            io.disconnect()
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    // Safety net — content must never remain hidden.
    const t = window.setTimeout(() => setShown(true), 4000)
    return () => {
      io.disconnect()
      window.clearTimeout(t)
    }
  }, [reduce])

  return (
    <div
      ref={ref}
      className={className}
      style={
        reduce
          ? undefined
          : {
              opacity: shown ? 1 : 0,
              transform: shown ? 'none' : 'translateY(18px)',
              transition: `opacity 500ms cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 500ms cubic-bezier(0.22,1,0.36,1) ${delay}s`,
            }
      }
    >
      {children}
    </div>
  )
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-400">
      {children}
    </p>
  )
}

/**
 * Two deliberately different treatments so the page does not read as the same
 * centered eyebrow/heading/lead block repeated eight times:
 *
 *  - "center"    a classic centered stack, used sparingly for pivot sections
 *  - "editorial" left-aligned masthead with a rule and the lead set beside the
 *                title, the way a news section front is laid out
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'center',
  accent,
}: {
  eyebrow?: string
  title: React.ReactNode
  lead?: React.ReactNode
  align?: 'center' | 'editorial'
  accent?: string
}) {
  if (align === 'editorial') {
    return (
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-b-2 border-[var(--fg)] pb-3">
        <div className="min-w-0">
          {eyebrow ? (
            <p
              className="mb-1 font-display text-xs font-bold uppercase tracking-[0.18em]"
              style={{ color: accent ?? 'var(--color-brand-600)' }}
            >
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        </div>
        {lead ? (
          <p className="max-w-md text-sm leading-relaxed text-muted">{lead}</p>
        ) : null}
      </div>
    )
  }

  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      {lead ? (
        <p className="mt-4 text-lg leading-relaxed text-muted">{lead}</p>
      ) : null}
    </div>
  )
}
