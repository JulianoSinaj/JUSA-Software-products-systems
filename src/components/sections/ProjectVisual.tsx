import type { Project } from '../../data/projects'
import { useLocale } from '../../i18n'
import { cn } from '../../lib/cn'

export const isCode = (href: string) => new URL(href).host === 'github.com'

/**
 * A project's picture: desktop and phone screenshots, or, for systems with
 * no public screen, the path a request takes through them.
 *
 * `still` renders it without scroll-motion hooks or the link wrapper, for
 * places the section's motion does not reach (the mobile detail sheet).
 */
export function ProjectVisual({ project, still = false }: { project: Project; still?: boolean }) {
  const { t } = useLocale()
  if (project.shot) {
    const frame = (
      <span data-visual={still ? undefined : ''} className="relative block pr-[9%] pb-10">
        <span data-shot={still ? undefined : ''} className="shot block bg-canvas">
          <img
            src={`/work/${project.shot}.jpg`}
            alt={t.work.onDesktop(project.name)}
            width={1280}
            height={800}
            loading={still ? 'eager' : 'lazy'}
            decoding="async"
            className="block w-full transition-[scale] duration-[1200ms] ease-out-soft group-hover/visual:scale-[1.03]"
          />
        </span>
        <span data-phone={still ? undefined : ''} className="shot absolute right-0 bottom-0 block w-[23%] bg-canvas">
          <img
            src={`/work/${project.shot}-phone.jpg`}
            alt={t.work.onPhone(project.name)}
            width={390}
            height={844}
            loading={still ? 'eager' : 'lazy'}
            decoding="async"
            className="block w-full"
          />
        </span>
      </span>
    )
    if (!project.href || still) return frame
    // The keyboard path is the labelled button beside it; this is a larger pointer target.
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-label={`${project.linkLabel}: ${project.name} ${t.common.newTab}`}
        data-cursor-label={isCode(project.href) ? t.work.viewCode : t.work.visitSite}
        className="group/visual block"
      >
        {frame}
      </a>
    )
  }

  const reveal = still ? {} : { 'data-reveal-item': '' }
  return (
    <figure className={cn('rounded-[1.25rem] p-6 text-ink sm:p-10', still ? 'border border-line bg-raised' : 'bg-canvas')}>
      <figcaption className="meta flex justify-between text-faint">
        <span>{t.work.howBuilt(project.name)}</span>
        <span className="max-sm:hidden">{t.work.requestPath}</span>
      </figcaption>
      <ol data-reveal-group={still ? undefined : ''} className="mt-8">
        {project.flow?.map((step, index) => (
          <li key={step.name} {...reveal} className="relative grid grid-cols-[2.5rem_1fr] gap-x-4 pb-6 last:pb-0">
            {index < (project.flow?.length ?? 0) - 1 && (
              <span aria-hidden="true" className="absolute top-8 bottom-1 left-[0.95rem] w-px bg-line" />
            )}
            <span className="meta flex size-8 items-center justify-center rounded-full border border-accent text-accent">
              {index + 1}
            </span>
            <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line pt-1 pb-5">
              <span className="display text-2xl sm:text-3xl">{step.name}</span>
              <span className="text-sm text-muted">{step.note}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  )
}
