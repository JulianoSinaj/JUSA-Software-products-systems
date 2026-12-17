import { ChevronDown } from 'lucide-react'
import { locales, useLocale } from '../../i18n'

/**
 * Language picker. The pill shows the short code; a native select lies
 * over it, so phones get their own picker and keyboards work as expected.
 */
export function LanguageSelect() {
  const { locale, t, setLocale } = useLocale()
  return (
    <div className="meta relative inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-3 transition-colors duration-300 hover:border-ink/40 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent sm:px-4">
      <span aria-hidden="true">{locale}</span>
      <ChevronDown className="size-3 text-faint" aria-hidden="true" />
      <select
        aria-label={t.common.language}
        value={locale}
        onChange={(event) => {
          const next = locales.find(({ id }) => id === event.target.value)
          if (next) setLocale(next.id)
        }}
        // 16px text: anything smaller makes iOS zoom the page on focus.
        className="absolute inset-0 size-full appearance-none text-base tracking-normal normal-case opacity-0"
      >
        {locales.map(({ id, name }) => (
          <option key={id} value={id} lang={id} className="bg-canvas text-ink">
            {name}
          </option>
        ))}
      </select>
    </div>
  )
}
