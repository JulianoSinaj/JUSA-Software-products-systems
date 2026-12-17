import * as Dialog from '@radix-ui/react-dialog'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useRef, type KeyboardEvent, type TouchEvent } from 'react'
import type { Project } from '../../data/projects'
import { useLocale } from '../../i18n'
import { ease, gsap, motionEnabled } from '../../lib/motion'
import { getLenis } from '../motion/SmoothScroll'
import { ButtonLink } from '../ui/Button'
import { ProjectVisual } from './ProjectVisual'

const pad = (n: number) => String(n).padStart(2, '0')
const CARD_RADIUS = 20

/** The clip-path that crops the full-screen sheet down to `card`. */
function insetOf(card: HTMLElement | null | undefined, sheet: HTMLElement) {
  if (!card) return `inset(50% 50% 50% 50% round ${CARD_RADIUS}px)`
  const c = card.getBoundingClientRect()
  const s = sheet.getBoundingClientRect()
  return `inset(${c.top - s.top}px ${s.right - c.right}px ${s.bottom - c.bottom}px ${c.left - s.left}px round ${CARD_RADIUS}px)`
}

const FULL = 'inset(0px 0px 0px 0px round 0px)'
/** Content rising into the sheet. Explicit end values, so a restart can never leave it hidden. */
const rise = { from: { autoAlpha: 0, y: 28 }, to: { autoAlpha: 1, y: 0, ease: ease.out } }
/** A swipe this long (and more sideways than down) moves to the neighbouring project. */
const SWIPE = 64
/** Touches that start this close to the screen edge belong to the browser's back gesture. */
const EDGE = 24
/** What moves when the project changes: everything but the top bar. */
const BODY = '[data-sheet-in]:not([data-sheet-bar])'

/**
 * A project opened from its mobile card. The card's surface grows to fill
 * the screen (clip-path from the card's box), then the content rises in.
 * Closing runs it backwards into whichever card is current, so moving to
 * another project inside the sheet lands you on that card in the rail.
 *
 * Inside the sheet, swipe left or right (or press ← →) for the next or
 * previous project; the content follows the finger, then slides in from
 * the side you swiped towards.
 */
export function ProjectSheet({
  projects,
  index,
  cardFor,
  onIndexChange,
  onClose,
}: {
  projects: Project[]
  /** Open project, or null when closed. */
  index: number | null
  /** The card a project expands from and collapses back into. */
  cardFor: (index: number) => HTMLElement | null | undefined
  onIndexChange: (index: number) => void
  onClose: () => void
}) {
  const { t } = useLocale()
  const sheet = useRef<HTMLDivElement | null>(null)
  const body = useRef<HTMLElement>(null)
  /** +1 when moving to the next project, -1 to the previous one. */
  const direction = useRef(1)
  const touch = useRef<{ x: number; y: number; axis: 'x' | 'y' | null } | null>(null)
  const closing = useRef(false)
  const current = useRef(index)
  current.current = index
  // The last project shown, still known after the sheet has closed.
  const last = useRef(index ?? 0)
  if (index !== null) last.current = index
  const open = index !== null
  const project = index === null ? null : projects[index]

  useEffect(() => {
    const lenis = getLenis()
    if (open) lenis?.stop()
    else lenis?.start()
  }, [open])

  // Runs when the sheet mounts (before paint): grow it out of the card.
  // Radix can hand the same node to the ref again; only the first time animates.
  const attach = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node || node === sheet.current) return
      sheet.current = node
      if (current.current === null) return
      closing.current = false
      if (!motionEnabled()) return
      gsap
        .timeline()
        .fromTo(node, { clipPath: insetOf(cardFor(current.current), node) }, { clipPath: FULL, duration: 0.75, ease: ease.out })
        .fromTo(node.querySelectorAll('[data-sheet-in]'), rise.from, { ...rise.to, duration: 0.8, stagger: 0.06 }, 0.22)
    },
    [cardFor],
  )

  // Moving to another project inside the sheet: back to the top, content rises again.
  const shown = useRef(index)
  useLayoutEffect(() => {
    const node = sheet.current
    if (index === null || shown.current === null || shown.current === index || !node) {
      shown.current = index
      return
    }
    shown.current = index
    node.scrollTo({ top: 0 })
    if (body.current) gsap.set(body.current, { x: 0, autoAlpha: 1 })
    if (motionEnabled()) {
      gsap.fromTo(
        node.querySelectorAll(BODY),
        { autoAlpha: 0, x: 56 * direction.current, y: 0 },
        { autoAlpha: 1, x: 0, y: 0, ease: ease.out, duration: 0.7, stagger: 0.04, overwrite: true },
      )
    }
  }, [index])

  const step = (dir: 1 | -1) => {
    if (index === null || closing.current || projects.length < 2) return
    direction.current = dir
    onIndexChange((index + dir + projects.length) % projects.length)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    step(event.key === 'ArrowRight' ? 1 : -1)
  }

  // Swipe: decide the axis on the first few pixels, then only a sideways
  // gesture is ours; a vertical one is left to the sheet's own scrolling.
  const onTouchStart = (event: TouchEvent) => {
    const t = event.touches[0]
    touch.current =
      event.touches.length === 1 && t.clientX > EDGE && t.clientX < window.innerWidth - EDGE
        ? { x: t.clientX, y: t.clientY, axis: null }
        : null
  }
  const onTouchMove = (event: TouchEvent) => {
    const start = touch.current
    if (!start) return
    const t = event.touches[0]
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    if (!start.axis) {
      if (Math.hypot(dx, dy) < 10) return
      start.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
    }
    if (start.axis === 'x' && body.current && motionEnabled()) {
      gsap.set(body.current, { x: dx * 0.35, autoAlpha: 1 - Math.min(Math.abs(dx) / 700, 0.35) })
    }
  }
  const onTouchEnd = (event: TouchEvent) => {
    const start = touch.current
    touch.current = null
    if (!start || start.axis !== 'x') return
    const t = event.changedTouches[0]
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    if (Math.abs(dx) >= SWIPE && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1)
    else if (body.current) gsap.to(body.current, { x: 0, autoAlpha: 1, duration: 0.45, ease: ease.out })
  }

  const close = () => {
    const node = sheet.current
    if (closing.current) return
    if (!node || !motionEnabled() || current.current === null) {
      sheet.current = null
      onClose()
      return
    }
    closing.current = true
    gsap
      .timeline({
        onComplete: () => {
          sheet.current = null
          onClose()
        },
      })
      .to(node.querySelectorAll('[data-sheet-in]'), { autoAlpha: 0, duration: 0.2, ease: 'power1.out' })
      .to(node, { clipPath: insetOf(cardFor(current.current), node), duration: 0.55, ease: ease.inOut }, 0.08)
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) close()
      }}
    >
      <Dialog.Portal>
        <Dialog.Content
          ref={attach}
          aria-describedby={undefined}
          data-lenis-prevent
          onKeyDown={onKeyDown}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
          onCloseAutoFocus={(event) => {
            // Return focus to the card now in front, without scrolling to it.
            event.preventDefault()
            cardFor(last.current)?.focus({ preventScroll: true })
          }}
          className="fixed inset-0 z-[60] touch-pan-y overflow-x-hidden overflow-y-auto overscroll-contain bg-canvas text-ink outline-none"
        >
          {project && index !== null && (
            <>
              <div className="sticky top-0 z-10 border-b border-line bg-canvas/85 backdrop-blur-md">
                <div data-sheet-in data-sheet-bar className="frame flex h-[4.5rem] items-center justify-between gap-4">
                  <p className="meta text-faint tabular-nums">
                    {t.work.label} · {pad(index + 1)} / {pad(projects.length)}
                  </p>
                  <Dialog.Close className="meta inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 transition-[scale,background-color] duration-150 ease-out-soft select-none active:scale-[0.96] active:bg-ink/10">
                    {t.common.close}
                    <X className="size-3.5" aria-hidden="true" />
                  </Dialog.Close>
                </div>
              </div>

              <article ref={body} className="frame max-w-3xl pt-8 pb-14">
                <div data-sheet-in>
                  <ProjectVisual project={project} still />
                </div>

                <Dialog.Title data-sheet-in className="display mt-10 text-[clamp(2.75rem,13vw,4.5rem)]">
                  {project.name}
                </Dialog.Title>
                <p data-sheet-in className="voice mt-3 text-xl text-accent">
                  {project.kind}
                </p>
                <p data-sheet-in className="mt-6 text-[17px] leading-[1.7] text-muted">
                  {project.summary}
                </p>

                <div data-sheet-in className="mt-9">
                  <h3 className="meta text-faint">{t.work.highlights}</h3>
                  <ul className="mt-3 border-t border-line">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-4 border-b border-line py-3.5 text-[15px]">
                        <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div data-sheet-in className="mt-8">
                  <h3 className="meta text-faint">{t.work.builtWith}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <li key={item} className="meta rounded-full border border-line px-3 py-1.5 text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {project.href && (
                  <div data-sheet-in className="mt-10">
                    <ButtonLink href={project.href} target="_blank" rel="noreferrer" className="w-full">
                      {project.linkLabel}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                      <span className="sr-only">{t.work.linkContext(project.name)}</span>
                    </ButtonLink>
                  </div>
                )}

                {projects.length > 1 && (
                  <div data-sheet-in className="mt-14 border-t border-line pt-6">
                    <p className="meta flex items-center justify-between gap-4 text-faint">
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        className="meta -my-3 inline-flex min-h-11 items-center gap-2 transition-[opacity] duration-150 select-none active:opacity-60"
                      >
                        <ArrowLeft className="size-3.5" aria-hidden="true" />
                        {t.work.previous}
                      </button>
                      <span aria-hidden="true">{t.work.swipe}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      className="mt-6 flex w-full items-center justify-between gap-6 text-left transition-[opacity] duration-150 select-none active:opacity-60"
                    >
                      <span>
                        <span className="meta block text-faint">{t.work.nextProject}</span>
                        <span className="display mt-3 block text-[clamp(2rem,9vw,3rem)]">
                          {projects[(index + 1) % projects.length].name}
                        </span>
                      </span>
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-canvas">
                        <ArrowRight className="size-5" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                )}
              </article>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
