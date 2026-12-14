import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/**
 * Section opener: label, headline revealed by line, lead
 * paragraph offset to the right. Motion comes from useSectionMotion.
 */
export function SectionIntro({
  label,
  title,
  accent,
  children,
  tone = 'dark',
}: {
  label: string
  title: string
  accent: string
  children?: ReactNode
  tone?: 'dark' | 'light' | 'accent'
}) {
  const accentText = { dark: 'text-accent', light: 'text-accent-on-light', accent: 'text-canvas' }[tone]
  const leadText = { dark: 'text-muted', light: 'text-faint-on-light', accent: 'text-canvas' }[tone]
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-x-10">
      <div className="lg:col-span-8">
        <p data-scramble className={cn('meta', accentText)}>
          {label}
        </p>
        <h2 data-split className="display mt-8 text-[clamp(2.75rem,6.4vw,6.5rem)]">
          {title} <span className={cn('voice', accentText)}>{accent}</span>
        </h2>
      </div>
      {children && (
        <p data-reveal="0.15" className={cn('max-w-md text-lg leading-[1.65] lg:col-span-4', leadText)}>
          {children}
        </p>
      )}
    </div>
  )
}
