import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { finePointer, gsap, motionEnabled, useGSAP } from '../../lib/motion'

type Variant = 'light' | 'accent' | 'outline' | 'dark'

const base =
  'group meta inline-flex min-h-12 items-center justify-center rounded-full px-6 font-medium ' +
  'transition-[scale,background-color,color,border-color] duration-150 ease-out-soft active:scale-[0.97] ' +
  'disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  light: 'bg-ink text-canvas hover:bg-white',
  accent: 'bg-accent text-canvas focus-visible:outline-ink',
  outline: 'border border-ink/30 bg-canvas/60 text-ink backdrop-blur-sm hover:border-ink/60',
  dark: 'bg-canvas text-ink focus-visible:outline-accent-on-light',
}

/** Pulls the element toward the pointer while hovered, then eases home. */
function useMagnetic<T extends HTMLElement>(strength = 0.25) {
  const ref = useRef<T>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el || !motionEnabled() || !finePointer()) return
      const vars = { duration: 0.6, ease: 'power3.out' }
      const xTo = gsap.quickTo(el, 'x', vars)
      const yTo = gsap.quickTo(el, 'y', vars)
      const onMove = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect()
        xTo((event.clientX - rect.left - rect.width / 2) * strength)
        yTo((event.clientY - rect.top - rect.height / 2) * strength)
      }
      const onLeave = () => {
        xTo(0)
        yTo(0)
      }
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
      return () => {
        el.removeEventListener('pointermove', onMove)
        el.removeEventListener('pointerleave', onLeave)
      }
    },
    { scope: ref },
  )
  return ref
}

/** Label that rolls up on hover and focus; the copy is hidden from assistive tech. */
function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

interface Style {
  variant?: Variant
  children: ReactNode
}

export function ButtonLink({ variant = 'light', className, children, ...rest }: Style & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const ref = useMagnetic<HTMLAnchorElement>()
  return (
    <a ref={ref} className={cn(base, variants[variant], className)} {...rest}>
      <Roll>{children}</Roll>
    </a>
  )
}

export function Button({ variant = 'light', className, children, ...rest }: Style & ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useMagnetic<HTMLButtonElement>(0.12)
  return (
    <button ref={ref} className={cn(base, variants[variant], className)} {...rest}>
      <Roll>{children}</Roll>
    </button>
  )
}
