export const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Smooth-scroll to an element id on the current page. */
export function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
}

/** Feeds the cursor position to a card's radial highlight (--x / --y). */
export function trackPointer(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--x', e.clientX - r.left + 'px')
  el.style.setProperty('--y', e.clientY - r.top + 'px')
}
