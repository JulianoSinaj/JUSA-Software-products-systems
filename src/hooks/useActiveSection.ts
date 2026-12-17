import { useEffect, useState } from 'react'
import { navIds } from '../data/site'

/** Id of the nav section currently crossing the upper part of the viewport. */
export function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35
      const current = navIds.find((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect()
        return box && box.top <= line && box.bottom > line
      })
      setActive(current ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return active
}
