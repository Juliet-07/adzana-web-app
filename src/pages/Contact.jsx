import { Link } from 'react-router-dom'
import Page from '../components/Page'
import Hero from '../components/Hero'
import Icon from '../components/Icon'
import ContactForm from '../components/ContactForm'
import { site } from '../config/site'

export default function Contact() {
  return (
    <Page title="Contact | Adzana Healthcare">
      <Hero className="hero-contact hero-sm dark" aria-labelledby="contact-h1">
        <div className="wrap">
          <span className="pill rise" style={{ '--i': '0' }}>
            <i></i>Contact
          </span>
          <h1 id="contact-h1" className="rise" style={{ '--i': '1' }} tabIndex="-1">
            Tell us what you're working on.
          </h1>
          <p className="lead rise" style={{ '--i': '2' }}>
            Whether you need a digital solution, a training programme or a research partner, send us a short note and the right person will
            reply.
          </p>
        </div>
      </Hero>

      <section className="section tint" style={{ paddingTop: 'calc(var(--cut) + clamp(40px,5vw,72px))' }} aria-label="Contact form">
        <div className="wrap contact-grid">
          <div>
            <h2 style={{ fontSize: 'clamp(1.6rem,2.6vw,2.1rem)' }}>Choose a starting point.</h2>
            <p className="lead" style={{ marginTop: '14px' }}>
              Pick the topic closest to your request and we'll route it to the right team.
            </p>
            <div className="routes">
              <Link to="/contact" state={{ interest: 'Digital solutions' }} className="route">
                <span className="tile t-digital">
                  <Icon name="digital" className="ico" />
                </span>
                <span>
                  <b>Digital projects</b>
                  <small>Software, data and integration</small>
                </span>
                <Icon name="arrow" className="ico go" />
              </Link>
              <Link to="/contact" state={{ interest: 'Professional training' }} className="route">
                <span className="tile t-training">
                  <Icon name="training" className="ico" />
                </span>
                <span>
                  <b>Training programmes</b>
                  <small>Courses and team development</small>
                </span>
                <Icon name="arrow" className="ico go" />
              </Link>
              <Link to="/contact" state={{ interest: 'Research' }} className="route">
                <span className="tile t-research">
                  <Icon name="research" className="ico" />
                </span>
                <span>
                  <b>Research studies</b>
                  <small>Evidence and evaluation</small>
                </span>
                <Icon name="arrow" className="ico go" />
              </Link>
              <Link to="/contact" state={{ interest: 'A partnership' }} className="route">
                <span className="tile t-coral">
                  <Icon name="globe" className="ico" />
                </span>
                <span>
                  <b>Partnerships and media</b>
                  <small>Collaboration and press</small>
                </span>
                <Icon name="arrow" className="ico go" />
              </Link>
            </div>
            <dl className="details">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd>
                  <span>{site.address}</span>
                </dd>
              </div>
            </dl>
          </div>

          <ContactForm />
        </div>
      </section>
    </Page>
  )
}
