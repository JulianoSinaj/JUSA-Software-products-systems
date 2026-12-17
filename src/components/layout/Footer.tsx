import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { navIds, site } from '../../data/site'
import { useLocale } from '../../i18n'
import { SplitText, ease, gsap, motionEnabled, padMasks, useGSAP, useSectionMotion } from '../../lib/motion'
import { scrollToId } from '../motion/SmoothScroll'

const linkClass = 'group inline-flex min-h-11 items-center gap-2 transition-colors duration-300 hover:text-accent'

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { t } = useLocale()
  useSectionMotion(ref)

  // The oversized signature rises letter by letter as the footer arrives.
  useGSAP(
    () => {
      if (!motionEnabled()) return
      const split = SplitText.create('[data-wordmark]', { type: 'words,chars', mask: 'chars' })
      padMasks(split.masks)
      gsap.from(split.chars, {
        yPercent: 110,
        duration: 1.4,
        ease: ease.out,
        stagger: { each: 0.04, from: 'start' },
        scrollTrigger: { trigger: '[data-wordmark]', start: 'clamp(top 92%)', once: true },
      })
    },
    { scope: ref },
  )

  const contacts = [
    site.email && { label: 'Email', href: `mailto:${site.email}`, external: false },
    { label: 'GitHub', href: site.links.github, external: true },
    site.links.linkedin && { label: 'LinkedIn', href: site.links.linkedin, external: true },
  ].filter((item): item is { label: string; href: string; external: boolean } => Boolean(item))

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line pt-16 sm:pt-20">
      <div className="frame">
        <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-10">
          <div className="sm:col-span-2 lg:col-span-6">
            <p data-scramble className="meta text-faint">
              {t.footer.question}
            </p>
            <a
              href="#contact"
              className="group display mt-6 inline-flex items-center gap-4 text-[clamp(1.75rem,3vw,2.75rem)] transition-colors duration-300 hover:text-accent"
            >
              {t.footer.title} <span className="voice">{t.footer.accent}</span>
              <ArrowUpRight
                className="size-[0.6em] transition-[rotate] duration-500 ease-out-soft group-hover:rotate-45"
                aria-hidden="true"
              />
            </a>
          </div>

          <nav aria-label={t.navLabels.footer} className="lg:col-span-2 lg:col-start-8">
            <p className="meta text-faint">{t.footer.index}</p>
            <ul className="mt-4">
              {([...navIds, 'contact'] as const).map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className={linkClass}>
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="meta text-faint">{t.footer.elsewhere}</p>
            <ul className="mt-4">
              {contacts.map((item) => (
                <li key={item.label}>
                  <a href={item.href} {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})} className={linkClass}>
                    {item.label}
                    <ArrowUpRight
                      className="size-3.5 transition-[translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    {item.external && <span className="sr-only">{t.common.newTab}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="meta mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-faint">
          <span>
            © {new Date().getFullYear()} {site.name} · {site.studio}
          </span>
          <button
            type="button"
            onClick={() => scrollToId('home')}
            className="group inline-flex min-h-11 items-center gap-3 transition-colors hover:text-ink"
          >
            {t.footer.backToTop}
            <span className="flex size-8 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-canvas">
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>

      <p
        data-wordmark
        aria-hidden="true"
        className="display mt-6 text-center text-[13.6vw] leading-[0.78] whitespace-nowrap text-ink/[0.12] select-none sm:text-ink/[0.07]"
      >
        Juliano Sinaj
      </p>
    </footer>
  )
}
