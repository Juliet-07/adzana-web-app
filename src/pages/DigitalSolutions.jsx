import { Link } from 'react-router-dom'
import Page from '../components/Page'
import Hero from '../components/Hero'
import Icon from '../components/Icon'
import { scrollToId } from '../lib/dom'

export default function DigitalSolutions() {
  return (
    <Page title="Digital solutions | Adzana Healthcare">
      <Hero className="hero-digital dark" aria-labelledby="digital-h1">
        <div className="wrap hero-grid">
          <div>
            <span className="pill rise" style={{ '--i': '0' }}>
              <i></i>Digital solutions
            </span>
            <h1 id="digital-h1" className="rise" style={{ '--i': '1' }} tabIndex="-1">
              Digital tools that improve healthcare systems.
            </h1>
            <p className="lead rise" style={{ '--i': '2' }}>
              We design and build software, data and AI tools that help healthcare systems run better, with the healthcare expertise to get
              the details right.
            </p>
            <div className="actions rise" style={{ '--i': '3' }}>
              <Link to="/contact" state={{ interest: 'Digital solutions' }} className="btn btn-white">
                Discuss a project
              </Link>
              <button onClick={() => scrollToId('capabilities')} className="btn btn-glass">
                See what we build
              </button>
            </div>
          </div>
          <div className="mock-wrap rise" style={{ '--i': '2' }} aria-hidden="true">
            <div className="app">
              <div className="app-bar">
                <span className="dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <span className="t">Health system overview</span>
              </div>
              <div className="app-body">
                <div className="app-side">
                  <span className="on">
                    <Icon name="chart" className="ico" />
                  </span>
                  <span>
                    <Icon name="calendar" className="ico" />
                  </span>
                  <span>
                    <Icon name="users" className="ico" />
                  </span>
                  <span>
                    <Icon name="message" className="ico" />
                  </span>
                  <span>
                    <Icon name="file" className="ico" />
                  </span>
                </div>
                <div className="app-main">
                  <div className="kpis">
                    <div className="kpi">
                      <small>Facilities online</small>
                      <b>18</b>
                      <em>+2</em>
                    </div>
                    <div className="kpi">
                      <small>Reports in</small>
                      <b>142</b>
                    </div>
                    <div className="kpi">
                      <small>Open alerts</small>
                      <b>3</b>
                    </div>
                  </div>
                  <div className="panel">
                    <h4>
                      Service activity <small>Last 30 days</small>
                    </h4>
                    <svg className="chart" viewBox="0 0 320 96" preserveAspectRatio="none">
                      <path d="M0 70C26 64 42 76 70 56S120 22 150 38 204 70 236 34 288 18 320 10V96H0Z" fill="url(#gAreaV)" />
                      <path
                        d="M0 70C26 64 42 76 70 56S120 22 150 38 204 70 236 34 288 18 320 10"
                        fill="none"
                        stroke="url(#gBV)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>
                  <div className="panel">
                    <h4>
                      Facility reports <small>This week</small>
                    </h4>
                    <div className="row">
                      <span className="av" style={{ background: 'linear-gradient(140deg,#3E94F4,#5B3FD6)' }}>
                        CA
                      </span>
                      <div>
                        <b>Monthly service report</b>
                        <small>Community clinic A</small>
                      </div>
                      <span className="st st-b">Submitted</span>
                    </div>
                    <div className="row">
                      <span className="av" style={{ background: 'linear-gradient(140deg,#1FB584,#1F72D6)' }}>
                        RH
                      </span>
                      <div>
                        <b>Stock check</b>
                        <small>Regional hospital</small>
                      </div>
                      <span className="st st-m">Complete</span>
                    </div>
                    <div className="row">
                      <span className="av" style={{ background: 'linear-gradient(140deg,#7C5CF4,#D92B41)' }}>
                        DO
                      </span>
                      <div>
                        <b>Referral data</b>
                        <small>District health office</small>
                      </div>
                      <span className="st st-c">Due today</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="float-chip fc-a">
              <span className="tile t-research">
                <Icon name="shield" className="ico" />
              </span>
              <div>
                Secure by design<small>Role-based access</small>
              </div>
            </div>
            <div className="float-chip fc-b">
              <span className="tile t-digital">
                <Icon name="spark" className="ico" />
              </span>
              <div>
                AI insight<small>Stock-out risk flagged</small>
              </div>
            </div>
            <p className="note">Illustrative interface</p>
          </div>
        </div>
      </Hero>

      <section className="section tint" id="capabilities" aria-labelledby="cap-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="cap-h">Digital tools to improve health systems.</h2>
              <p className="lead">Practical tools for the institutions, managers and professionals who keep healthcare systems running.</p>
            </div>
          </div>
          <div className="feat-grid">
            <article className="card">
              <span className="tile t-digital">
                <Icon name="file" className="ico" />
              </span>
              <h3>Health information systems</h3>
              <p>Keep health information organised, current and easy to find, with workflows that match how teams actually work.</p>
            </article>
            <article className="card">
              <span className="tile t-research">
                <Icon name="chart" className="ico" />
              </span>
              <h3>Data, dashboards and reporting</h3>
              <p>Turn facility and programme data into dashboards that managers and planners can act on.</p>
            </article>
            <article className="card">
              <span className="tile t-training">
                <Icon name="spark" className="ico" />
              </span>
              <h3>AI-powered healthcare solutions</h3>
              <p>Applied AI that helps systems forecast demand, spot problems early and cut routine paperwork.</p>
            </article>
            <article className="card">
              <span className="tile t-coral">
                <Icon name="calendar" className="ico" />
              </span>
              <h3>Operations and supply tools</h3>
              <p>Manage appointments, referrals, stock and resources so facilities run smoothly.</p>
            </article>
            <article className="card">
              <span className="tile t-research">
                <Icon name="video" className="ico" />
              </span>
              <h3>Telehealth platforms</h3>
              <p>Software that lets health providers deliver care by video, phone or message across distances.</p>
            </article>
            <article className="card">
              <span className="tile t-digital">
                <Icon name="link" className="ico" />
              </span>
              <h3>Integration</h3>
              <p>Connect with the systems you already use, so information flows without re-entry.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section white" id="ai" aria-labelledby="ai-h">
        <div className="wrap two">
          <div className="sh">
            <h2 id="ai-h">AI-powered healthcare solutions.</h2>
            <p className="lead">
              We apply AI where it helps healthcare systems most: planning, early warning and routine administration. Every AI tool is
              reviewed by health professionals and built to support professional judgement, never to replace it.
            </p>
          </div>
          <ul className="principles">
            <li>
              <span className="tile t-digital">
                <Icon name="chart" className="ico" />
              </span>
              <div>
                <b>Forecast demand and supply</b>
                <p>Anticipate patient volumes and stock needs so facilities are ready.</p>
              </div>
            </li>
            <li>
              <span className="tile t-coral">
                <Icon name="alert" className="ico" />
              </span>
              <div>
                <b>Spot problems early</b>
                <p>Flag unusual patterns in reports and data before they become crises.</p>
              </div>
            </li>
            <li>
              <span className="tile t-training">
                <Icon name="file" className="ico" />
              </span>
              <div>
                <b>Reduce routine paperwork</b>
                <p>Automate data entry, summaries and reports so staff have more time for people.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section tint" id="expertise" aria-labelledby="dwc-h">
        <div className="wrap two">
          <div className="sh">
            <h2 id="dwc-h">Healthcare expertise in every tool.</h2>
            <p className="lead">
              Software only works in a health system if it fits how that system works. Our team combines engineering with deep healthcare
              knowledge, and we work alongside health professionals from the first sketch to launch.
            </p>
          </div>
          <ul className="principles">
            <li>
              <span className="tile t-digital">
                <Icon name="layers" className="ico" />
              </span>
              <div>
                <b>Understands health workflows</b>
                <p>Clinical, administrative and reporting processes shape every design decision.</p>
              </div>
            </li>
            <li>
              <span className="tile t-research">
                <Icon name="book" className="ico" />
              </span>
              <div>
                <b>Speaks the language of the sector</b>
                <p>Health data, terminology and standards are part of how we plan and build.</p>
              </div>
            </li>
            <li>
              <span className="tile t-training">
                <Icon name="pin" className="ico" />
              </span>
              <div>
                <b>Works where you work</b>
                <p>Tools designed for real conditions: busy facilities, patchy connectivity and mixed experience with technology.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section white" aria-labelledby="dproc-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="dproc-h">From first conversation to live service.</h2>
            </div>
          </div>
          <div className="steps">
            <div className="step">
              <div className="num">1</div>
              <h3>Discover</h3>
              <p>We learn your goals, your workflows and the people who will use the tool.</p>
            </div>
            <div className="step">
              <div className="num">2</div>
              <h3>Design</h3>
              <p>We shape the experience with health professionals and test it early with real users.</p>
            </div>
            <div className="step">
              <div className="num">3</div>
              <h3>Build and test</h3>
              <p>We build in stages, testing for usability, safety and performance as we go.</p>
            </div>
            <div className="step">
              <div className="num">4</div>
              <h3>Launch and support</h3>
              <p>We train your team, go live with care and keep improving from real feedback.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section band dark" aria-labelledby="sec-h" style={{ paddingBottom: 'clamp(110px,12vw,170px)' }}>
        <div
          className="aurora"
          aria-hidden="true"
          style={{ '--a1': 'var(--blue-500)', '--a2': 'var(--violet-600)', '--a3': 'var(--blue-300)', '--a4': 'var(--violet-500)' }}
        >
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </div>
        <div className="wrap">
          <div className="sh">
            <h2 id="sec-h">Privacy and safety are built in, not bolted on.</h2>
            <p className="lead">Health information is some of the most personal data there is. We design every product to respect that.</p>
          </div>
          <div className="sec-grid">
            <div className="sg">
              <span className="tile t-digital">
                <Icon name="lock" className="ico" />
              </span>
              <h3>Access control</h3>
              <p>People see only the information they need to do their job.</p>
            </div>
            <div className="sg">
              <span className="tile t-research">
                <Icon name="shield" className="ico" />
              </span>
              <h3>Data protection</h3>
              <p>Information is protected in storage and in transit, in line with applicable requirements.</p>
            </div>
            <div className="sg">
              <span className="tile t-training">
                <Icon name="stetho" className="ico" />
              </span>
              <h3>Expert review</h3>
              <p>Health professionals review workflows that affect care before they go live.</p>
            </div>
            <div className="sg">
              <span className="tile t-coral">
                <Icon name="pulse" className="ico" />
              </span>
              <h3>Reliability</h3>
              <p>We plan for the moments when systems must simply work.</p>
            </div>
          </div>
        </div>
      </section>
    </Page>
  )
}
