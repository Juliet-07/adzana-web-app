import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Icon from './Icon'
import Logo from './Logo'
import { SERVICE_PATHS, mailtoHref } from '../config/site'

const services = [
  {
    to: '/digital-solutions',
    tone: 't-digital',
    icon: 'digital',
    title: 'Digital solutions',
    text: 'Software and data tools that help healthcare systems run smoothly',
  },
  {
    to: '/training',
    tone: 't-training',
    icon: 'training',
    title: 'Professional training',
    text: 'Clinical and digital skills for the health workforce',
  },
  { to: '/research', tone: 't-research', icon: 'research', title: 'Research', text: 'Evidence on what works in healthcare systems' },
]

export default function Header() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [svcOpen, setSvcOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const svcRef = useRef(null)

  // Close menus whenever the route changes
  useEffect(() => {
    setMenuOpen(false)
    setSvcOpen(false)
  }, [pathname])

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.classList.toggle('nav-open', menuOpen)
    return () => document.body.classList.remove('nav-open')
  }, [menuOpen])

  // Navbar is transparent over the hero, then solid blue-navy once scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onDoc = (e) => {
      if (svcRef.current && !svcRef.current.contains(e.target)) setSvcOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSvcOpen(false)
        setMenuOpen(false)
      }
    }
    document.addEventListener('click', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="wrap hdr">
        <Link className="brand" to="/" aria-label="Adzana Healthcare, home">
          <Logo />
        </Link>

        <nav className={`primary${menuOpen ? ' open' : ''}`} id="primary" aria-label="Main">
          <ul>
            <li>
              <NavLink className="nav-link" to="/about">
                About
              </NavLink>
            </li>
            <li
              className={`has-menu${svcOpen ? ' open' : ''}`}
              ref={svcRef}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setSvcOpen(false)
              }}
            >
              <button
                className={`svc-btn${SERVICE_PATHS.includes(pathname) ? ' current' : ''}`}
                aria-expanded={svcOpen}
                aria-haspopup="true"
                aria-controls="svcMenu"
                onClick={() => setSvcOpen((v) => !v)}
              >
                Services <Icon name="chevron" />
              </button>
              <div className="menu" id="svcMenu">
                {services.map((s) => (
                  <NavLink key={s.to} className="mi" to={s.to}>
                    <span className={`tile ${s.tone}`} style={{ '--s': '44px' }}>
                      <Icon name={s.icon} />
                    </span>
                    <span>
                      <strong>{s.title}</strong>
                      <span>{s.text}</span>
                    </span>
                  </NavLink>
                ))}
              </div>
            </li>
            <li>
              <NavLink className="nav-link" to="/projects">
                Projects
              </NavLink>
            </li>
            <li>
              <NavLink className="nav-link" to="/partners">
                Partners
              </NavLink>
            </li>
            <li>
              <NavLink className="nav-link" to="/contact">
                Contact
              </NavLink>
            </li>
          </ul>
          <a className="btn btn-white btn-sm m-cta" href={mailtoHref()} onClick={() => setMenuOpen(false)}>
            Get in touch
          </a>
        </nav>

        <a className="btn btn-white btn-sm" href={mailtoHref()}>
          Get in touch
        </a>
        <button
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-controls="primary"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
