import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/dom'
import HeroBackdrop from './HeroBackdrop'

/**
 * Dark hero band: photo layer, aurora light, cursor spotlight.
 * `className` adds the per-page variant (e.g. "hero-home dark").
 */
export default function Hero({ className = '', children, ...rest }) {
  const ref = useRef(null)

  useEffect(() => {
    const hero = ref.current
    if (!hero || prefersReducedMotion()) return
    let raf = 0
    const onMove = (e) => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const r = hero.getBoundingClientRect()
        hero.style.setProperty('--mx', e.clientX - r.left + 'px')
        hero.style.setProperty('--my', e.clientY - r.top + 'px')
        const stage = hero.querySelector('#stage')
        if (stage) {
          stage.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
          stage.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
        }
      })
    }
    hero.addEventListener('pointermove', onMove)
    return () => {
      hero.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={ref} className={`hero ${className}`} {...rest}>
      <div className="hero-photo" aria-hidden="true" />
      <div className="aurora" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="spot" aria-hidden="true" />
      <HeroBackdrop />
      {children}
    </section>
  )
}
