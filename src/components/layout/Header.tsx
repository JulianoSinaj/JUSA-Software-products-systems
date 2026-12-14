import * as Dialog from '@radix-ui/react-dialog'
import { useEffect, useRef, useState } from 'react'
import { useActiveSection } from '../../hooks/useActiveSection'
import { navLinks, site } from '../../data/site'
import { cn } from '../../lib/cn'
import { ScrollTrigger, gsap, motionEnabled, useGSAP } from '../../lib/motion'
import { getLenis, scrollToId } from '../motion/SmoothScroll'
import { ButtonLink } from '../ui/Button'
import { Mark } from '../ui/Mark'

const menuLinks = [...navLinks, { id: 'contact', label: 'Start a project' }]

export function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const pending = useRef<string | null>(null)
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  useGSAP(
    () => {
      const header = headerRef.current
      if (!header) return
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: motionEnabled() ? 0.4 : true },
      })
      // Step aside while reading down; come back on the way up. Never hide focus.
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate(self) {
          const hide = self.direction === 1 && self.scroll() > 240 && !header.matches(':focus-within')
          header.dataset.hidden = String(hide)
        },
      })
    },
    { scope: headerRef },
  )

  useEffect(() => {
    const lenis = getLenis()
    if (open) lenis?.stop()
    else lenis?.start()
  }, [open])

  return (
    <header
      ref={headerRef}
      data-hidden="false"
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md transition-[translate] duration-500 ease-out-soft data-[hidden=true]:-translate-y-full"
    >
      <div className="frame flex h-[4.5rem] items-center justify-between gap-4 sm:h-20">
        <a href="#home" className="group flex min-h-11 items-center gap-3 text-lg font-semibold tracking-[-0.04em] uppercase sm:text-xl">
          <Mark />
          {site.studio}
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="meta flex items-center gap-8 xl:gap-10">
            {navLinks.map((link) => {
              const current = active === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={current ? 'location' : undefined}
                    className={cn(
                      'relative inline-flex min-h-11 items-center transition-colors duration-300',
                      current ? 'text-ink' : 'text-faint hover:text-ink',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute top-1/2 -left-3.5 size-1.5 -translate-y-1/2 rounded-full bg-accent transition-[scale,opacity] duration-500 ease-out-soft',
                        current ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                      )}
                    />
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="#contact" className="max-sm:hidden">
            Start a project
          </ButtonLink>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className="meta inline-flex min-h-11 items-center gap-3 rounded-full border border-line px-4 lg:hidden">
              Menu
              <span aria-hidden="true" className="flex w-4 flex-col gap-1">
                <span className="h-px bg-ink" />
                <span className="h-px w-2/3 bg-ink" />
              </span>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="menu-panel fixed inset-0 z-[60] flex flex-col bg-canvas"
                onCloseAutoFocus={() => {
                  if (pending.current) scrollToId(pending.current)
                  pending.current = null
                }}
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="frame flex h-[4.5rem] items-center justify-between border-b border-line">
                  <span className="flex items-center gap-3 text-lg font-semibold tracking-[-0.04em] uppercase">
                    <Mark />
                    {site.studio}
                  </span>
                  <Dialog.Close className="meta inline-flex min-h-11 items-center rounded-full border border-line px-4">
                    Close
                  </Dialog.Close>
                </div>
                <nav aria-label="Menu" className="frame flex flex-1 flex-col justify-center">
                  <ol>
                    {menuLinks.map((link, index) => (
                      <li key={link.id} className="overflow-hidden border-b border-line">
                        <a
                          href={`#${link.id}`}
                          style={{ '--i': index } as React.CSSProperties}
                          onClick={(event) => {
                            event.preventDefault()
                            pending.current = link.id
                            setOpen(false)
                          }}
                          className="menu-item flex min-h-16 items-baseline gap-5 py-4"
                        >
                          <span className="meta text-accent">{String(index + 1).padStart(2, '0')}</span>
                          <span className="display text-[clamp(2.5rem,12vw,4rem)]">{link.label}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
                <p className="frame meta flex justify-end py-6 text-faint">
                  <a href={site.links.github} target="_blank" rel="noreferrer" className="text-ink">
                    GitHub
                  </a>
                </p>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>

      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent"
      />
    </header>
  )
}
