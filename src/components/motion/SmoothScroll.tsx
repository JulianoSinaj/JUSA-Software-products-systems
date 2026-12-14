import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'
import { ScrollTrigger, gsap, motionEnabled } from '../../lib/motion'

let lenis: Lenis | null = null

/** The running Lenis instance, or null when smooth scrolling is off. */
export function getLenis() {
  return lenis
}

/** Scrolls to an element id, eased when Lenis runs. */
export function scrollToId(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  if (lenis) lenis.scrollTo(target)
  else target.scrollIntoView({ behavior: 'smooth' })
}

/**
 * Inertial scrolling driven from the GSAP ticker so Lenis and
 * ScrollTrigger share one clock. Skipped for reduced-motion visitors.
 */
export function SmoothScroll() {
  useEffect(() => {
    const root = document.documentElement
    root.dataset.motionReady = '1'
    const refresh = () => ScrollTrigger.refresh()
    document.fonts.ready.then(refresh)

    if (!motionEnabled()) return

    const instance = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, anchors: true, autoRaf: false })
    lenis = instance
    const off = instance.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      off()
      gsap.ticker.remove(tick)
      instance.destroy()
      lenis = null
    }
  }, [])

  return null
}
