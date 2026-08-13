import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

/**
 * Pure-CSS device frame. Screenshots (or CSS mocks) sit inside a 9:19.5 window,
 * so the page needs no external image host and works fully offline.
 */
export function PhoneFrame({
  children,
  className,
  /**
   * CSS aspect-ratio for the screen area. Defaults to a typical 9:19.5 handset.
   * Real screenshots are passed their own ratio so nothing gets cropped — the
   * app's bottom navigation bar sits right at the edge of every capture.
   */
  aspect = '9 / 19.5',
  /**
   * Real screenshots already start at the app bar, so the decorative speaker
   * notch would sit on top of the screen title. Off by default for those.
   */
  notch = false,
}: {
  children: ReactNode
  className?: string
  aspect?: string
  notch?: boolean
}) {
  return (
    <div
      className={cn(
        'relative w-[260px] shrink-0 rounded-[2.4rem] border border-slate-300/70 bg-slate-900 p-2 shadow-[0_18px_50px_-18px_rgb(15_23_42/0.45)] dark:border-slate-700',
        className,
      )}
    >
      {notch ? (
        <div
          aria-hidden
          className="absolute left-1/2 top-3.5 z-20 h-1.5 w-14 -translate-x-1/2 rounded-full bg-slate-700"
        />
      ) : null}
      <div
        className="relative w-full overflow-hidden rounded-[1.9rem] bg-white"
        style={{ aspectRatio: aspect }}
      >
        {children}
      </div>
    </div>
  )
}

/** Renders a real screenshot if present, otherwise a labelled placeholder. */
export function PhoneShot({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <PhoneFrame className={className}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="size-full object-cover object-top"
        onError={(e) => {
          const el = e.currentTarget
          el.style.display = 'none'
          el.parentElement?.classList.add('shot-missing')
        }}
      />
      <div className="pointer-events-none absolute inset-0 hidden place-items-center bg-[var(--bg-sunken)] p-4 text-center text-[11px] text-subtle [.shot-missing_&]:grid">
        {alt}
      </div>
    </PhoneFrame>
  )
}
