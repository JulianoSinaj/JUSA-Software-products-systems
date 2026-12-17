import { ArrowUpRight, Plus } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { projectsIn, type Project } from '../../data/projects'
import { useRail } from '../../hooks/useRail'
import { useLocale } from '../../i18n'
import { cn } from '../../lib/cn'
import { ease, gsap, motionEnabled, useGSAP, useSectionMotion } from '../../lib/motion'
import { ButtonLink } from '../ui/Button'
import { RailNav } from '../ui/RailNav'
import { SectionIntro } from '../ui/SectionIntro'
import { ProjectSheet } from './ProjectSheet'
import { isCode, ProjectVisual } from './ProjectVisual'

/** A project as a mobile card: picture on top, name, and a cue to open it. */
function ProjectCard({ project, index, onOpen, cardRef }: { project: Project; index: number; onOpen: () => void; cardRef: (node: HTMLButtonElement | null) => void }) {
  const { t } = useLocale()
  const code = project.href ? isCode(project.href) : false
  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="flex h-full w-full flex-col overflow-hidden rounded-[1.25rem] bg-canvas text-left text-ink transition-[scale] duration-150 ease-out-soft select-none [-webkit-touch-callout:none] active:scale-[0.98]"
    >
      {project.shot ? (
        <span className="block aspect-[16/10] overflow-hidden border-b border-line bg-raised">
          <img
            src={`/work/${project.shot}.jpg`}
            alt=""
            width={1280}
            height={800}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="block size-full object-cover object-top"
          />
        </span>
      ) : (
        <span aria-hidden="true" className="flex aspect-[16/10] flex-col justify-center border-b border-line bg-raised px-5">
          <span className="meta text-faint">{t.work.requestPath}</span>
          <span className="mt-3 block">
            {project.flow?.map((step, i) => (
              <span key={step.name} className="flex items-center gap-3 py-1 text-[15px]">
                <span className="meta flex size-6 shrink-0 items-center justify-center rounded-full border border-accent text-[10px] text-accent">
                  {i + 1}
                </span>
                {step.name}
              </span>
            ))}
          </span>
        </span>
      )}
      <span className="flex flex-1 flex-col p-5">
        <span className="meta flex justify-between text-faint">
          <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
          <span>{code ? t.work.sourceCode : project.demo ? t.work.firstDemo : t.work.liveSite}</span>
        </span>
        <span className="display mt-5 block text-[2.25rem]">{project.name}</span>
        <span className="voice mt-2 mb-6 block text-lg leading-snug text-accent">{project.kind}</span>
        <span className="mt-auto flex items-center justify-between border-t border-line pt-4">
          <span className="meta">{t.work.viewProject}</span>
          <span className="flex size-10 items-center justify-center rounded-full bg-paper text-canvas">
            <Plus className="size-4" aria-hidden="true" />
          </span>
        </span>
      </span>
    </button>
  )
}

export function Projects() {
  const { t } = useLocale()
  const projects = projectsIn(t)
  const ref = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const rail = useRail<HTMLOListElement>()
  const cards = useRef<(HTMLButtonElement | null)[]>([])
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const cardFor = useCallback((index: number) => cards.current[index], [])
  useSectionMotion(ref)

  useGSAP(
    () => {
      if (!motionEnabled()) return
      // The contained card opens to full bleed as it arrives.
      gsap.fromTo(
        panelRef.current,
        { clipPath: 'inset(0% 3% 0% 3% round 2rem)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0rem)',
          ease: 'none',
          scrollTrigger: { trigger: panelRef.current, start: 'top bottom', end: 'top 15%', scrub: 1 },
        },
      )
      // Screenshots wipe open from the bottom; the phone rides a slower layer.
      gsap.utils.toArray<HTMLElement>('[data-visual]').forEach((visual) => {
        const shot = visual.querySelector('[data-shot]')
        const phone = visual.querySelector('[data-phone]')
        gsap
          .timeline({ scrollTrigger: { trigger: visual, start: 'top 80%', once: true } })
          .fromTo(shot, { clipPath: 'inset(100% 0% 0% 0% round 0.9rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 0.9rem)', duration: 1.3, ease: ease.inOut })
          .from(shot?.querySelector('img') ?? [], { scale: 1.18, duration: 1.6, ease: ease.out }, 0)
          .from(phone, { autoAlpha: 0, y: 60, duration: 1.2, ease: ease.out }, 0.45)
        gsap.fromTo(
          phone,
          { yPercent: 14 },
          { yPercent: -14, ease: 'none', scrollTrigger: { trigger: visual, start: 'top bottom', end: 'bottom top', scrub: 1 } },
        )
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="work" className="relative">
      <div ref={panelRef} className="isolate bg-paper section-y text-canvas">
        <div className="frame">
          <SectionIntro label={t.work.label} title={t.work.title} accent={t.work.accent} tone="light">
            {t.work.lead}
          </SectionIntro>

          {/* Below lg: a rail of cards; tapping one opens the full project. */}
          <div className="section-gap lg:hidden">
            <ol ref={rail.ref} data-reveal-group className="rail" aria-label={t.work.list}>
              {projects.map((project, index) => (
                <li key={project.id} data-reveal-item>
                  <ProjectCard
                    project={project}
                    index={index}
                    onOpen={() => setOpenIndex(index)}
                    cardRef={(node) => {
                      cards.current[index] = node
                    }}
                  />
                </li>
              ))}
            </ol>
            <RailNav rail={rail} noun="project" tone="light" />
          </div>

          {/* From lg: alternating case studies. */}
          <ol className="section-gap space-y-28 max-lg:hidden">
            {projects.map((project, index) => (
              <li
                key={project.id}
                className="grid gap-8 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr] lg:items-center lg:gap-x-10 lg:gap-y-0"
              >
                {/* Mobile reads title → screenshot → details; on desktop the title sits atop the text column, centred beside the visual. */}
                <div data-reveal-group className={cn('lg:col-span-4 lg:row-start-2', index % 2 === 1 ? 'lg:col-start-1' : 'lg:col-start-9')}>
                  <h3 data-reveal-item className="display text-[clamp(2.5rem,4.4vw,4.25rem)] lg:mt-5">
                    {project.name}
                  </h3>
                </div>
                <div className={cn('lg:col-span-7 lg:row-span-4 lg:row-start-1', index % 2 === 1 ? 'lg:col-start-6' : 'lg:col-start-1')}>
                  <ProjectVisual project={project} />
                </div>
                <div data-reveal-group className={cn('lg:col-span-4 lg:row-start-3', index % 2 === 1 ? 'lg:col-start-1' : 'lg:col-start-9')}>
                  <p data-reveal-item className="voice text-xl lg:mt-3 text-accent-on-light">
                    {project.kind}
                  </p>
                  <p data-reveal-item className="mt-6 leading-[1.65]">
                    {project.summary}
                  </p>
                  <ul data-reveal-item className="mt-7 border-t border-line-on-light">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-4 border-b border-line-on-light py-3 text-[15px]">
                        <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-accent-on-light" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <ul data-reveal-item className="mt-5 flex flex-wrap gap-2" aria-label={t.work.builtWith}>
                    {project.stack.map((item) => (
                      <li key={item} className="meta rounded-full border border-canvas/20 px-3 py-1.5 text-faint-on-light">
                        {item}
                      </li>
                    ))}
                  </ul>
                  {project.href && (
                    <div data-reveal-item className="mt-9">
                      <ButtonLink href={project.href} target="_blank" rel="noreferrer" variant="dark">
                        {project.linkLabel}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                        <span className="sr-only">{t.work.linkContext(project.name)}</span>
                      </ButtonLink>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>

        </div>
      </div>

      <ProjectSheet
        projects={projects}
        index={openIndex}
        cardFor={cardFor}
        onIndexChange={(index) => {
          setOpenIndex(index)
          rail.go(index, true)
        }}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  )
}
