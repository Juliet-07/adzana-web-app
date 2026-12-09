import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sprite from './Sprite'
import Header from './Header'
import Footer from './Footer'
import CtaBand from './CtaBand'

// The closing call-to-action appears on the main pages only
const CTA_PATHS = ['/', '/about', '/digital-solutions', '/training', '/research', '/projects', '/partners']

export default function Layout() {
  const { pathname } = useLocation()
  const first = useRef(true)

  // On navigation: back to the top, and move focus to the new page heading
  useEffect(() => {
    window.scrollTo(0, 0)
    if (!first.current) {
      const h = document.querySelector('.page h1')
      if (h) h.focus({ preventScroll: true })
    }
    first.current = false
  }, [pathname])

  const showCta = CTA_PATHS.includes(pathname.replace(/\/+$/, '') || '/')

  return (
    <>
      <Sprite />
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
        {showCta && <CtaBand />}
      </main>
      <Footer />
    </>
  )
}
