import { Fragment, useRef } from 'react'
import { gsap, motionEnabled, useGSAP } from '../../lib/motion'
import { Mark } from '../ui/Mark'

const disciplines = ['Architecture', 'Interface', 'Data', 'Delivery']

function Line({ voice }: { voice?: boolean }) {
  // Repeated so the track never runs out of text while it moves.
  return (
    <div data-track className="flex w-max items-center gap-[0.35em] pr-[0.35em] whitespace-nowrap">
      {[0, 1, 2].map((copy) => (
        <Fragment key={copy}>
          {disciplines.map((word) => (
            <Fragment key={word}>
              <span className={voice ? 'voice text-accent' : undefined}>{word}</span>
              <Mark className="size-[0.32em]" />
            </Fragment>
          ))}
        </Fragment>
      ))}
    </div>
  )
}

/**
 * Two rows that move only with scroll, in opposite directions. Nothing
 * moves on its own, so there is nothing to pause.
 */
export function Marquee() {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const root = ref.current
      if (!root || !motionEnabled()) return
      const [first, second] = gsap.utils.toArray<HTMLElement>('[data-track]', root)
      const scrollTrigger = { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 1 }
      gsap.fromTo(first, { xPercent: 0 }, { xPercent: -22, ease: 'none', scrollTrigger })
      gsap.fromTo(second, { xPercent: -22 }, { xPercent: 0, ease: 'none', scrollTrigger })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden border-y border-line py-8 select-none sm:py-10">
      <div className="display text-[clamp(3.5rem,9vw,9rem)] leading-[1.05]">
        <Line />
        <Line voice />
      </div>
    </div>
  )
}
