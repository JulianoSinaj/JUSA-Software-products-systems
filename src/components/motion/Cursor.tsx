import { useRef, useState } from 'react'
import { duration, ease, finePointer, gsap, motionEnabled, useGSAP } from '../../lib/motion'

const INTERACTIVE = 'a, button, [role="button"], label[for], select, summary'
const TEXT_ENTRY = 'input:not([type="checkbox"]):not([type="radio"]), textarea'

/**
 * A ring that trails the pointer (difference blend, so it reads on dark
 * and light) and grows over controls. Targets with `data-cursor-label`
 * swap the ring for an accent pill carrying that label. The native
 * cursor stays; text fields hide the ring. Fine pointers only.
 */
export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [enabled] = useState(() => motionEnabled() && finePointer())

  useGSAP(
    () => {
      const ring = ringRef.current
      const pill = pillRef.current
      if (!enabled || !ring || !pill) return

      const follow = { duration: 0.4, ease: 'power3.out' }
      const moves = [ring, pill].flatMap((el) => [gsap.quickTo(el, 'x', follow), gsap.quickTo(el, 'y', follow)])
      const to = (el: gsap.TweenTarget, vars: gsap.TweenVars) =>
        gsap.to(el, { duration: duration.hover, ease: ease.out, overwrite: 'auto', ...vars })
      let visible = false

      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return
        if (!visible) {
          gsap.set([ring, pill], { x: event.clientX, y: event.clientY })
          to(ring, { autoAlpha: 1 })
          visible = true
        }
        moves.forEach((move, i) => move(i % 2 ? event.clientY : event.clientX))
      }

      const onOver = (event: PointerEvent) => {
        const target = event.target instanceof Element ? event.target : null
        const labelled = target?.closest<HTMLElement>('[data-cursor-label]')
        if (labelled) {
          setLabel(labelled.dataset.cursorLabel ?? '')
          to(ring, { scale: 0.4, autoAlpha: 0 })
          to(pill, { scale: 1, autoAlpha: 1 })
          return
        }
        to(pill, { scale: 0.6, autoAlpha: 0, duration: duration.ui })
        if (target?.closest(TEXT_ENTRY)) to(ring, { scale: 0.4, autoAlpha: 0 })
        else if (target?.closest(INTERACTIVE)) to(ring, { scale: 1.8, autoAlpha: 1 })
        else to(ring, { scale: 1, autoAlpha: visible ? 1 : 0 })
      }

      const onLeave = () => {
        visible = false
        to([ring, pill], { autoAlpha: 0, duration: duration.ui })
      }

      gsap.set([ring, pill], { xPercent: -50, yPercent: -50, autoAlpha: 0 })
      gsap.set(pill, { scale: 0.6 })
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerover', onOver)
      document.documentElement.addEventListener('pointerleave', onLeave)
      return () => {
        window.removeEventListener('pointermove', onMove)
        document.removeEventListener('pointerover', onOver)
        document.documentElement.removeEventListener('pointerleave', onLeave)
      }
    },
    { dependencies: [enabled] },
  )

  if (!enabled) return null
  return (
    <div aria-hidden="true">
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] size-9 rounded-full border border-white mix-blend-difference"
      />
      <div
        ref={pillRef}
        className="meta pointer-events-none fixed top-0 left-0 z-[90] rounded-full bg-accent px-4 py-2.5 whitespace-nowrap text-canvas"
      >
        {label}
      </div>
    </div>
  )
}
