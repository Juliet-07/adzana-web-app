import Page from '../components/Page'
import Hero from '../components/Hero'
import Icon from '../components/Icon'

export default function About() {
  return (
    <Page title="About | Adzana Healthcare">
      <Hero
        className="hero-sm dark"
        style={{ '--a1': 'var(--blue-500)', '--a2': 'var(--violet-500)', '--a3': 'var(--coral-500)', '--a4': 'var(--mint-500)' }}
        aria-labelledby="about-h1"
      >
        <div className="wrap hero-grid">
          <div>
            <span className="pill rise" style={{ '--i': '0' }}>
              <i></i>About Adzana
            </span>
            <h1 id="about-h1" className="rise" style={{ '--i': '1' }} tabIndex="-1">
              One company, three ways to strengthen healthcare systems.
            </h1>
            <p className="lead rise" style={{ '--i': '2' }}>
              Adzana is built on a simple belief: healthcare systems improve when technology, skilled people and strong evidence work
              together.
            </p>
          </div>
          <div
            className="mark-wrap"
            style={{ width: 'min(380px,70%)', justifySelf: 'center', animation: 'float 11s ease-in-out infinite' }}
            aria-hidden="true"
          >
            <div className="mark-fill"></div>
          </div>
        </div>
      </Hero>

      <section className="section tint" aria-labelledby="story-h">
        <div className="wrap split">
          <h2 id="story-h">Why we do all three.</h2>
          <div>
            <p className="story">A healthcare system is only as strong as its tools, its people and the evidence guiding its decisions.</p>
            <p className="lead">
              Most organisations work on one of these. We chose to work on all three, so each informs the others: digital solutions put good
              ideas into practice, training builds the skills to use them well, and research shows what works so the next solution and the
              next course are better.
            </p>
          </div>
        </div>
        {/* <div className="wrap">
          <div className="photo-panel" role="img" aria-label="A softly lit hospital corridor"></div>
        </div> */}
      </section>

      <section className="section white" aria-labelledby="mv-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="w-full text-center">
              <h2 id="mv-h">Where we're headed.</h2>
            </div>
          </div>
          <div className="mv">
            <article className="cell m1">
              <h3>Our mission</h3>
              <p>To strengthen healthcare systems by connecting digital solutions, skilled professionals and strong evidence.</p>
            </article>
            <article className="cell m2">
              <h3>Our vision</h3>
              <p>Healthcare systems that are connected, capable and evidence-led, so everyone can rely on quality care.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="p-10 md:p-20 tint" aria-labelledby="val-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="w-full flex flex-col items-center justify-center">
              <h2 id="val-h">What we stand for.</h2>
              <p className="lead text-center">Three values shape how we work with health professionals, institutions and partners.</p>
            </div>
          </div>
          <div className="val-grid">
            {/* <article className="card">
              <span className="tile t-coral">
                <Icon name="heart" className="ico" />
              </span>
              <h3>Compassion</h3>
              <p>We start with the people a health system serves, and we treat everyone with dignity and respect.</p>
            </article> */}
            <article className="card">
              <span className="tile t-digital">
                <Icon name="spark" className="ico" />
              </span>
              <h3>Innovation</h3>
              <p>We use technology where it makes care better, safer or more accessible, and nowhere else.</p>
            </article>
            <article className="card">
              <span className="tile t-training">
                <Icon name="target" className="ico" />
              </span>
              <h3>Excellence</h3>
              <p>We hold our software, our teaching and our research to a high and visible standard.</p>
            </article>
            <article className="card">
              <span className="tile t-research">
                <Icon name="shield" className="ico" />
              </span>
              <h3>Integrity</h3>
              <p>We are honest about what we can do, careful with health information and accountable for results.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section white hidden" aria-labelledby="team-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="team-h">Leadership.</h2>
              <p className="lead">The people guiding Adzana's digital, training and research work.</p>
            </div>
          </div>

          <div className="team">
            <div className="person">
              <span className="av">AB</span>
              <div>
                <b>Name to be added</b>
                <small>Founder and Chief Executive</small>
              </div>
            </div>
            <div className="person">
              <span className="av">CD</span>
              <div>
                <b>Name to be added</b>
                <small>Head of Digital Solutions</small>
              </div>
            </div>
            <div className="person">
              <span className="av">EF</span>
              <div>
                <b>Name to be added</b>
                <small>Head of Research and Training</small>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Page>
  )
}
