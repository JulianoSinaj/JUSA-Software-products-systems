import { cn } from '../../lib/cn'

/**
 * The brand mark, "Cradle": the old survey ring opens into a J that holds its
 * point. The stroke takes the text colour; the point is always the accent.
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={cn('size-7 shrink-0', className)}>
      <path d="M36 5V28A12 12 0 0 1 12 28" stroke="currentColor" strokeWidth="6" />
      <circle
        cx="24"
        cy="28"
        r="3.5"
        className="origin-center fill-accent transition-[scale] duration-500 ease-out-soft [transform-box:fill-box] group-hover:scale-150"
      />
    </svg>
  )
}
