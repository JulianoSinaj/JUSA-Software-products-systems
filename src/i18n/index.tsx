import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { getLenis } from '../components/motion/SmoothScroll'
import { ScrollTrigger } from '../lib/motion'
import { en, type Copy } from './en'
import { it } from './it'
import { sq } from './sq'

export type { Copy }

const copies = { en, sq, it }
export type Locale = keyof typeof copies

/** In menu order. Each language is named in itself, so anyone can find their own. */
export const locales: { id: Locale; name: string }[] = [
  { id: 'en', name: 'English' },
  { id: 'sq', name: 'Shqip' },
  { id: 'it', name: 'Italiano' },
]

const DEFAULT_LOCALE: Locale = 'en'
const STORAGE_KEY = 'jusa.locale'

/** English unless the visitor has picked another language before. */
function storedLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return locales.find(({ id }) => id === stored)?.id ?? DEFAULT_LOCALE
  } catch {
    return DEFAULT_LOCALE // storage blocked
  }
}

/** Keeps <html lang>, the tab title and the description in the language shown. */
function describeDocument(locale: Locale) {
  const { title, description } = copies[locale].meta
  document.documentElement.lang = locale
  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
}

/** Where the reader is: the section under the header, and how far through it (0–1). */
interface Place {
  id: string
  progress: number
}

/** Just below the header, in pixels from the top of the viewport. */
const READING_LINE = 96

function currentPlace(): Place | null {
  for (const section of document.querySelectorAll<HTMLElement>('main > section[id]')) {
    const box = section.getBoundingClientRect()
    if (box.top <= READING_LINE && box.bottom > READING_LINE) {
      return { id: section.id, progress: (READING_LINE - box.top) / box.height }
    }
  }
  return null
}

/** Sections change height with the language, so return to the same place, not the same pixel. */
function returnTo({ id, progress }: Place) {
  const box = document.getElementById(id)?.getBoundingClientRect()
  if (!box) return
  const top = Math.max(0, window.scrollY + box.top + progress * box.height - READING_LINE)
  const lenis = getLenis()
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(top, { immediate: true, force: true })
  } else window.scrollTo({ top, behavior: 'instant' })
}

const LocaleContext = createContext<{ locale: Locale; t: Copy; setLocale: (locale: Locale) => void } | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState(storedLocale)
  const place = useRef<Place | null>(null)

  const setLocale = useCallback((next: Locale) => {
    place.current = currentPlace()
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage blocked: the choice lasts for this visit.
    }
  }, [])

  // Runs after every section has mounted in the new language, before paint.
  useLayoutEffect(() => {
    describeDocument(locale)
    if (!place.current) return
    returnTo(place.current)
    place.current = null
    ScrollTrigger.refresh()
  }, [locale])

  const value = useMemo(() => ({ locale, t: copies[locale], setLocale }), [locale, setLocale])
  return <LocaleContext value={value}>{children}</LocaleContext>
}

/** The current language, its copy (`t`), and a way to change it. */
export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) throw new Error('useLocale must be used inside <LocaleProvider>')
  return value
}
