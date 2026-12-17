import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Rail } from '../../hooks/useRail'
import { useLocale, type Copy } from '../../i18n'
import { cn } from '../../lib/cn'

type Tone = 'dark' | 'light' | 'accent'

const tones: Record<Tone, { text: string; track: string; fill: string; button: string }> = {
  dark: { text: 'text-faint', track: 'bg-line', fill: 'bg-accent', button: 'border-line text-ink active:bg-ink/10' },
  light: {
    text: 'text-faint-on-light',
    track: 'bg-line-on-light',
    fill: 'bg-accent-on-light',
    button: 'border-canvas/20 text-canvas active:bg-canvas/10',
  },
  accent: { text: 'text-canvas', track: 'bg-canvas/20', fill: 'bg-canvas', button: 'border-canvas/30 text-canvas active:bg-canvas/10' },
}

/**
 * Counter, progress and previous/next for a swipe rail. Shown below `lg`
 * only, where the rail is active. Swiping is the main gesture; the buttons
 * are for anyone who does not swipe, and for keyboards.
 */
export function RailNav({ rail, noun, tone = 'dark', className }: { rail: Rail; noun: keyof Copy['rail']; tone?: Tone; className?: string }) {
  const { index, count, go } = rail
  const { t } = useLocale()
  const labels = t.rail[noun]
  const style = tones[tone]
  const pad = (n: number) => String(n).padStart(2, '0')
  if (count < 2) return null

  return (
    <div className={cn('mt-6 flex items-center gap-5 lg:hidden', className)}>
      <p className={cn('meta shrink-0 tabular-nums', style.text)} aria-live="polite" aria-atomic="true">
        <span className="sr-only">{labels.item} </span>
        {pad(index + 1)} <span aria-hidden="true">/</span>
        <span className="sr-only">{t.railOf}</span> {pad(count)}
      </p>
      <div aria-hidden="true" className={cn('relative h-px flex-1 overflow-hidden', style.track)}>
        <div
          className={cn('absolute inset-y-0 left-0 w-full origin-left transition-[scale] duration-500 ease-out-soft', style.fill)}
          style={{ scale: `${(index + 1) / count} 1` }}
        />
      </div>
      <div className="flex shrink-0 gap-2">
        {[
          { label: labels.previous, Icon: ArrowLeft, to: index - 1, disabled: index === 0 },
          { label: labels.next, Icon: ArrowRight, to: index + 1, disabled: index === count - 1 },
        ].map(({ label, Icon, to, disabled }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            disabled={disabled}
            onClick={() => go(to)}
            className={cn(
              'flex size-11 items-center justify-center rounded-full border transition-[opacity,scale,background-color] duration-150 ease-out-soft select-none active:scale-[0.94] disabled:opacity-30',
              style.button,
            )}
          >
            <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  )
}
