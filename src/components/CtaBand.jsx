import { Link } from 'react-router-dom'

/** Closing call to action, shown on the main pages. */
export default function CtaBand() {
  return (
    <section className="cta dark" id="ctaBand" aria-labelledby="cta-h">
      <div className="cta-photo" aria-hidden="true" />
      <div
        className="aurora"
        aria-hidden="true"
        style={{ '--a1': 'var(--blue-500)', '--a2': 'var(--violet-500)', '--a3': 'var(--coral-500)', '--a4': 'var(--mint-500)' }}
      >
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="mark-ghost" aria-hidden="true" />
      <div className="wrap">
        <h2 id="cta-h">Let's strengthen healthcare systems, together.</h2>
        <p>Tell us what you're trying to achieve. We'll show you where digital solutions, training or research can help.</p>
        <div className="actions">
          <Link className="btn btn-white" to="/contact">
            Contact Adzana
          </Link>
          <Link className="btn btn-glass" to="/about">
            About us
          </Link>
        </div>
      </div>
    </section>
  )
}
