import * as React from 'react'

import { cn } from '@/lib/utils'

/**
 * Surface primitive. The design system flags "complex shadows" as an
 * anti-pattern, so elevation is carried by a hairline border plus a single
 * very soft shadow.
 */
export const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[0_1px_2px_rgb(15_23_42/0.04)]',
      className,
    )}
    {...props}
  />
))
Card.displayName = 'Card'

export const CardBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-6', className)} {...props} />
))
CardBody.displayName = 'CardBody'
