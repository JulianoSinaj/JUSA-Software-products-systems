import { useCallback, useEffect, useRef, useState } from 'react'
import { motionEnabled } from '../lib/motion'

/** The rail is only a rail below `lg`; above it the list is laid out normally. */
const RAIL_QUERY = '(width < 64rem)'
/** How far a mouse drag must travel before it counts as a move to the next card. */
const DRAG_THRESHOLD = 48

/**
 * State for a `rail` scroller: which card is in front, and a way to move to
 * another. Every way of moving sideways works:
 *  - touch swipe and trackpad: native scroll-snap (Lenis is told to stay out)
 *  - mouse: click and drag, released onto the next or previous card
 *  - keyboard: ← and → while focus is in the rail
 */
export function useRail<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null)
  const [index, setIndex] = useState(0)
  const [count, setCount] = useState(0)
  const current = useRef(0)

  const cardsOf = (track: HTMLElement) => Array.from(track.children) as HTMLElement[]

  const go = useCallback((target: number, instant = false) => {
    const track = ref.current
    if (!track) return
    const cards = cardsOf(track)
    const card = cards[Math.max(0, Math.min(target, cards.length - 1))]
    if (!card) return
    track.scrollTo({
      left: card.offsetLeft - cards[0].offsetLeft,
      behavior: instant || !motionEnabled() ? 'instant' : 'smooth',
    })
  }, [])

  // Which card is in front.
  useEffect(() => {
    const track = ref.current
    if (!track) return
    let frame = 0

    const measure = () => {
      frame = 0
      const cards = cardsOf(track)
      setCount(cards.length)
      if (!cards.length) return
      const max = track.scrollWidth - track.clientWidth
      let nearest = 0
      // At the far end the last cards cannot snap to the start; count the end as the last card.
      if (max > 0 && track.scrollLeft >= max - 2) nearest = cards.length - 1
      else {
        const start = cards[0].offsetLeft
        const distance = (card: HTMLElement) => Math.abs(card.offsetLeft - start - track.scrollLeft)
        cards.forEach((card, i) => {
          if (distance(card) < distance(cards[nearest])) nearest = i
        })
      }
      current.current = nearest
      setIndex(nearest)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    measure()
    track.addEventListener('scroll', onScroll, { passive: true })
    const observer = new ResizeObserver(onScroll)
    observer.observe(track)
    return () => {
      track.removeEventListener('scroll', onScroll)
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  // Trackpad, mouse and keyboard.
  useEffect(() => {
    const track = ref.current
    if (!track) return
    const query = window.matchMedia(RAIL_QUERY)

    // Lenis would swallow a sideways trackpad swipe; leave horizontal gestures to the browser.
    track.setAttribute('data-lenis-prevent-horizontal', '')

    // Focusable only while it is a rail, so the arrow keys have somewhere to land.
    const syncFocusable = () => {
      if (query.matches) track.tabIndex = 0
      else track.removeAttribute('tabindex')
    }
    syncFocusable()
    query.addEventListener('change', syncFocusable)

    const onKey = (event: KeyboardEvent) => {
      if (!query.matches || (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft')) return
      event.preventDefault()
      go(current.current + (event.key === 'ArrowRight' ? 1 : -1))
    }

    // Mouse drag. Snap is suspended while the card follows the pointer, then
    // the release settles on the neighbour in the direction of the drag.
    let drag: { x: number; left: number; from: number; moved: boolean } | null = null
    const onDown = (event: PointerEvent) => {
      if (!query.matches || event.pointerType !== 'mouse' || event.button !== 0) return
      drag = { x: event.clientX, left: track.scrollLeft, from: current.current, moved: false }
    }
    const onMove = (event: PointerEvent) => {
      if (!drag) return
      const dx = event.clientX - drag.x
      if (!drag.moved && Math.abs(dx) < 4) return
      if (!drag.moved) {
        drag.moved = true
        track.setPointerCapture(event.pointerId)
        track.style.scrollSnapType = 'none'
        track.style.cursor = 'grabbing'
      }
      track.scrollLeft = drag.left - dx
    }
    const onUp = (event: PointerEvent) => {
      if (!drag) return
      const { moved, from, x } = drag
      drag = null
      if (!moved) return
      if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId)
      track.style.cursor = ''
      const dx = event.clientX - x
      const step = Math.abs(dx) < DRAG_THRESHOLD ? 0 : dx < 0 ? 1 : -1
      // Back on before the settle, or the browser snaps on its own the moment it returns.
      track.style.scrollSnapType = ''
      go(from + step)
      // A drag that ends over a card is not a click on it.
      track.addEventListener('click', swallow, { capture: true, once: true })
      setTimeout(() => track.removeEventListener('click', swallow, { capture: true }), 0)
    }
    const swallow = (event: Event) => {
      event.preventDefault()
      event.stopPropagation()
    }
    // Images and links would otherwise start a native drag-and-drop.
    const noNativeDrag = (event: DragEvent) => {
      if (query.matches) event.preventDefault()
    }

    track.addEventListener('keydown', onKey)
    track.addEventListener('pointerdown', onDown)
    track.addEventListener('pointermove', onMove)
    track.addEventListener('pointerup', onUp)
    track.addEventListener('pointercancel', onUp)
    track.addEventListener('dragstart', noNativeDrag)
    return () => {
      query.removeEventListener('change', syncFocusable)
      track.removeEventListener('keydown', onKey)
      track.removeEventListener('pointerdown', onDown)
      track.removeEventListener('pointermove', onMove)
      track.removeEventListener('pointerup', onUp)
      track.removeEventListener('pointercancel', onUp)
      track.removeEventListener('dragstart', noNativeDrag)
    }
  }, [go])

  return { ref, index, count, go }
}

export type Rail = ReturnType<typeof useRail>
