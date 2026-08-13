import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'

import { Ticker } from '@/components/Ticker'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/section'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '#corpus', label: 'Corpus' },
  { href: '#how', label: 'Working' },
  { href: '#screens', label: 'App' },
  { href: '#explain', label: 'Explainability' },
  { href: '#bilingual', label: 'Bilingual' },
  { href: '#engineering', label: 'Engineering' },
  { href: '#stack', label: 'Stack' },
]

function useTheme() {
  const [dark, setDark] = useState(() =>
    typeof window === 'undefined'
      ? false
      : window.matchMedia('(prefers-color-scheme: dark)').matches,
  )
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])
  return { dark, toggle: () => setDark((d) => !d) }
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { dark, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-200',
        scrolled
          ? 'border-b border-[var(--border-subtle)] bg-[color-mix(in_oklab,var(--bg)_88%,transparent)] backdrop-blur-md'
          : 'border-b border-transparent',
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5">
          <img src="/logo.png" alt="" className="size-8 rounded-lg" />
          <span className="font-display text-[15px] font-bold tracking-tight">
            NewsTrust<span className="text-brand-600 dark:text-brand-400">AI</span>
          </span>
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm text-muted transition-colors duration-200 hover:bg-[var(--bg-sunken)] hover:text-[var(--fg)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors duration-200 hover:bg-[var(--bg-sunken)] hover:text-[var(--fg)]"
          >
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#demo">See it work</a>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg text-muted hover:bg-[var(--bg-sunken)] lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </Container>

      {/* Live headline strip sits inside the fixed header, under the nav row —
          the same place a news site puts its breaking bar. */}
      <Ticker />

      {open ? (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] lg:hidden">
          <Container className="flex flex-col py-2">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-muted hover:bg-[var(--bg-sunken)] hover:text-[var(--fg)]"
              >
                {l.label}
              </a>
            ))}
          </Container>
        </div>
      ) : null}
    </header>
  )
}
