import { Link } from 'react-router-dom'
import Page from '../components/Page'
import Hero from '../components/Hero'
import Icon from '../components/Icon'
import LogoSlots from '../components/LogoSlots'

export default function Partners() {
  return (
    <Page title="Partners | Adzana Healthcare">
      <Hero
        className="hero-sm dark"
        style={{ '--a1': 'var(--mint-500)', '--a2': 'var(--blue-500)', '--a3': 'var(--violet-500)', '--a4': 'var(--coral-500)' }}
        aria-labelledby="partners-h1"
      >
        <div className="wrap hero-grid">
          <div>
            <span className="pill rise" style={{ '--i': '0' }}>
              <i></i>Partners
            </span>
            <h1 id="partners-h1" className="rise" style={{ '--i': '1' }} tabIndex="-1">
              Stronger systems are built together.
            </h1>
            <p className="lead rise" style={{ '--i': '2' }}>
              We work with organisations that share our goal, from public agencies and hospitals to universities, NGOs and funders.
            </p>
            <div className="actions rise" style={{ '--i': '3' }}>
              <Link to="/contact" state={{ interest: 'A partnership' }} className="btn btn-white">
                Become a partner
              </Link>
            </div>
          </div>
          <div
            className="mark-wrap"
            style={{ width: 'min(300px,60%)', justifySelf: 'center', animation: 'float 11s ease-in-out infinite' }}
            aria-hidden="true"
          >
            <div className="mark-fill"></div>
          </div>
        </div>
      </Hero>

      <section className="section tint" aria-labelledby="pwho-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="pwho-h">Who we work with.</h2>
              <p className="lead">Four kinds of partner, each helping healthcare systems reach further.</p>
            </div>
          </div>
          <div className="draft" style={{ margin: '0 0 28px' }}>
            <Icon name="alert" className="ico" />
            <p>Partner names and logos will be added once they are confirmed. Placeholders are shown for design review.</p>
          </div>
          <div className="pgrid">
            <article className="card">
              <span className="tile t-digital">
                <Icon name="layers" className="ico" />
              </span>
              <h3>Ministries and public agencies</h3>
              <p>Digital systems, workforce development and evidence to support planning, policy and delivery.</p>
              <div className="logos three">
                <LogoSlots count={3} />
              </div>
            </article>
            <article className="card">
              <span className="tile t-training">
                <Icon name="building" className="ico" />
              </span>
              <h3>Hospitals and clinics</h3>
              <p>Tools and training that help facilities deliver reliable, high-quality services.</p>
              <div className="logos three">
                <LogoSlots count={3} />
              </div>
            </article>
            <article className="card">
              <span className="tile t-research">
                <Icon name="research" className="ico" />
              </span>
              <h3>Universities and research institutes</h3>
              <p>Joint studies, evaluation and evidence that builds local research capacity.</p>
              <div className="logos three">
                <LogoSlots count={3} />
              </div>
            </article>
            <article className="card">
              <span className="tile t-coral">
                <Icon name="globe" className="ico" />
              </span>
              <h3>NGOs, funders and technology partners</h3>
              <p>Programmes and platforms that reach further when organisations combine their strengths.</p>
              <div className="logos three">
                <LogoSlots count={3} />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section white" aria-labelledby="pwhy-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="pwhy-h">Why partner with Adzana.</h2>
            </div>
          </div>
          <div className="feat-grid">
            <article className="card">
              <span className="tile t-digital">
                <Icon name="layers" className="ico" />
              </span>
              <h3>One team, three practices</h3>
              <p>Digital solutions, training and research work together, so you don't have to coordinate three separate providers.</p>
            </article>
            <article className="card">
              <span className="tile t-research">
                <Icon name="research" className="ico" />
              </span>
              <h3>Practical and evidence-led</h3>
              <p>We test what we build and measure what changes, so you can see what your investment achieves.</p>
            </article>
            <article className="card">
              <span className="tile t-training">
                <Icon name="users" className="ico" />
              </span>
              <h3>Built to last</h3>
              <p>We build local skills and capacity, so improvements continue after a project ends.</p>
            </article>
          </div>
        </div>
      </section>
    </Page>
  )
}
