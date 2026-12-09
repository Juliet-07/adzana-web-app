import { Link } from 'react-router-dom'
import Logo from './Logo'
import { site } from '../config/site'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div>
          <Logo label="Adzana Healthcare" />
          <p className="foot-tag">
            Digital solutions, professional training and research, working together to strengthen healthcare systems.
          </p>
        </div>
        <div>
          <h3>Services</h3>
          <ul>
            <li>
              <Link to="/digital-solutions">Digital solutions</Link>
            </li>
            <li>
              <Link to="/training">Professional training</Link>
            </li>
            <li>
              <Link to="/research">Research</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            <li>
              <Link to="/about">About Adzana</Link>
            </li>
            <li>
              <Link to="/projects">Projects</Link>
            </li>
            <li>
              <Link to="/partners">Partners</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3>Get in touch</h3>
          <ul>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <span>{site.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap foot-base">
        <p>
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved. Adzana builds digital tools, training and research for
          healthcare systems and does not provide care to individuals. Information on this site is general and isn't medical advice.
        </p>
        <nav aria-label="Legal">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </nav>
      </div>
    </footer>
  )
}
