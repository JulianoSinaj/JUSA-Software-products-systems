import { Fragment } from 'react'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { Cursor } from './components/motion/Cursor'
import { SmoothScroll } from './components/motion/SmoothScroll'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Faq } from './components/sections/Faq'
import { Hero } from './components/sections/Hero'
import { Marquee } from './components/sections/Marquee'
import { Process } from './components/sections/Process'
import { Projects } from './components/sections/Projects'
import { Services } from './components/sections/Services'
import { Stack } from './components/sections/Stack'
import { useLocale } from './i18n'

/**
 * GSAP rewrites the DOM of headlines and labels (split lines, decoded
 * letters), so React cannot swap their text in place. Keying them by
 * language builds them afresh instead. Hero and Contact do this inside, to
 * keep the running terrain and whatever is already typed in the form.
 */
export default function App() {
  const { locale, t } = useLocale()
  return (
    <>
      <SmoothScroll />
      <a
        href="#main"
        className="meta fixed top-3 left-4 z-[70] -translate-y-24 rounded-full bg-ink px-5 py-3 text-canvas transition-[translate] duration-300 focus:translate-y-0"
      >
        {t.common.skipToContent}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Fragment key={locale}>
          <Projects />
          <Services />
          <Process />
          <Marquee />
          <Stack />
          <About />
          <Faq />
        </Fragment>
        <Contact />
      </main>
      <Footer key={locale} />
      <Cursor />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
