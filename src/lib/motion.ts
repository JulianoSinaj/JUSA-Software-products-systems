/**
 * The motion system: plugins, named eases, duration and stagger tokens,
 * and the shared scroll-reveal hook. See DESIGN.md §2.
 */
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import type { RefObject } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, CustomEase, ScrambleTextPlugin)

export { gsap, ScrollTrigger, SplitText, useGSAP }

export const ease = {
  /** Long deceleration — every entrance. */
  out: CustomEase.create('jusa.out', '0.16,1,0.3,1'),
  /** Symmetric — panels, rules, wipes. */
  inOut: CustomEase.create('jusa.inOut', '0.76,0,0.24,1'),
}

export const duration = { press: 0.15, ui: 0.3, hover: 0.5, reveal: 1, hero: 1.3 } as const
export const stagger = { chars: 0.035, lines: 0.1, items: 0.08 } as const

/** Where scroll reveals begin: the element's top crosses 85% of the viewport. */
export const REVEAL_START = 'top 85%'

/** True when the visitor allows motion (decided once, in index.html). */
export function motionEnabled(): boolean {
  return document.documentElement.classList.contains('has-motion')
}

/** True on devices with a precise, hovering pointer. */
export function finePointer(): boolean {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

/**
 * Grows SplitText masks so dots, accents, descenders and italic overhang are
 * not clipped. Negative margins cancel the padding, so nothing moves. Stacked
 * line masks are blocks whose margins collapse into the larger one, so from
 * the second line on the top margin has to cancel both paddings.
 */
export function padMasks(masks: Element[]) {
  masks.forEach((mask, i) => {
    const stacked = i > 0 && getComputedStyle(mask).display === 'block'
    gsap.set(mask, {
      paddingTop: '0.12em',
      marginTop: stacked ? '-0.28em' : '-0.12em',
      paddingBottom: '0.16em',
      marginBottom: '-0.16em',
      paddingRight: '0.12em',
      marginRight: '-0.12em',
    })
  })
}

/** Decodes a mono label in place. Text length never changes, so nothing shifts. */
export function scramble(el: HTMLElement, vars: gsap.TweenVars = {}) {
  const text = el.textContent ?? ''
  return gsap.to(el, {
    duration: 1.1,
    ease: ease.out,
    scrambleText: { text, chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·', speed: 0.6, revealDelay: 0.15 },
    onStart: () => {
      gsap.set(el, { autoAlpha: 1 })
    },
    ...vars,
  })
}

/**
 * Wires the shared scroll reveals inside `scope`:
 *  [data-split]        headline revealed line by line from masks
 *  [data-scramble]     mono label decodes
 *  [data-reveal="0.1"] block fades up (value = delay in seconds)
 *  [data-reveal-group] > [data-reveal-item]  staggered fade-up
 *  [data-rule]         hairline draws left → right
 *  [data-count="360"] [data-suffix="°"]      number counts up
 */
export function useSectionMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current
      if (!root || !motionEnabled()) return
      const all = <T extends HTMLElement = HTMLElement>(selector: string) => Array.from(root.querySelectorAll<T>(selector))
      const once = (trigger: Element, start = REVEAL_START) => ({ trigger, start, once: true })

      all('[data-split]').forEach((el) => {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit(self) {
            padMasks(self.masks)
            gsap.set(el, { autoAlpha: 1 })
            return gsap.from(self.lines, {
              yPercent: 115,
              duration: duration.reveal,
              ease: ease.out,
              stagger: stagger.lines,
              scrollTrigger: once(el),
            })
          },
        })
      })

      all('[data-scramble]').forEach((el) => scramble(el, { scrollTrigger: once(el) }))

      all('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 32,
          duration: duration.reveal,
          ease: ease.out,
          delay: Number(el.dataset.reveal) || 0,
          scrollTrigger: once(el),
        })
      })

      all('[data-reveal-group]').forEach((group) => {
        gsap.from(group.querySelectorAll('[data-reveal-item]'), {
          autoAlpha: 0,
          y: 28,
          duration: duration.reveal,
          ease: ease.out,
          stagger: stagger.items,
          scrollTrigger: once(group),
        })
      })

      all('[data-rule]').forEach((el) => {
        gsap.from(el, { scaleX: 0, transformOrigin: '0% 50%', duration: 1.4, ease: ease.inOut, scrollTrigger: once(el, 'top 92%') })
      })

      all('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count)
        const suffix = el.dataset.suffix ?? ''
        const counter = { value: 0 }
        el.textContent = `0${suffix}`
        gsap.to(counter, {
          value: end,
          duration: 1.8,
          ease: ease.out,
          scrollTrigger: once(el),
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}${suffix}`
          },
        })
      })
    },
    { scope },
  )
}
