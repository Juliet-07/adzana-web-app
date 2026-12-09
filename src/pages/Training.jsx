import { Link } from 'react-router-dom'
import Page from '../components/Page'
import Hero from '../components/Hero'
import Icon from '../components/Icon'
import { scrollToId } from '../lib/dom'

export default function Training() {
  return (
    <Page title="Professional training | Adzana Healthcare">
      <Hero className="hero-training dark" aria-labelledby="training-h1">
        <div className="wrap hero-grid">
          <div>
            <span className="pill rise" style={{ '--i': '0' }}>
              <i></i>Professional training
            </span>
            <h1 id="training-h1" className="rise" style={{ '--i': '1' }} tabIndex="-1">
              Training that builds the skills healthcare systems depend on.
            </h1>
            <p className="lead rise" style={{ '--i': '2' }}>
              Practical programmes for doctors, nurses and allied health professionals, shaped by the realities of working in healthcare
              systems and taught the way adults learn best.
            </p>
            <div className="actions rise" style={{ '--i': '3' }}>
              <Link to="/contact" state={{ interest: 'Professional training' }} className="btn btn-white">
                Plan a programme
              </Link>
              <button onClick={() => scrollToId('programmes')} className="btn btn-glass">
                Browse programmes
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
                <span className="t">Learning pathway</span>
              </div>
              <div className="app-body" style={{ gridTemplateColumns: '1fr' }}>
                <div className="app-main">
                  <div className="panel">
                    <div className="ring-lg">
                      <svg viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#EDF1FA" strokeWidth="10" />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="url(#gVC)"
                          strokeWidth="10"
                          strokeLinecap="round"
                          strokeDasharray="251.3"
                          strokeDashoffset="70.4"
                          transform="rotate(-90 50 50)"
                        />
                        <text
                          x="50"
                          y="57"
                          textAnchor="middle"
                          fill="#080F2B"
                          fontSize="21"
                          fontWeight="600"
                          fontFamily="Sora Variable,Sora,sans-serif"
                        >
                          72%
                        </text>
                      </svg>
                      <div>
                        <b style={{ fontSize: '1rem', color: 'var(--ink-900)', letterSpacing: '-.02em' }}>Clinical skills pathway</b>
                        <br />
                        <small className="muted">Module 3 of 5 · Next session Thursday</small>
                      </div>
                    </div>
                    <div className="mod done">
                      <span className="n">
                        <Icon name="check" className="ico" />
                      </span>
                      <div>
                        <b>Patient assessment essentials</b>
                        <small>Completed</small>
                      </div>
                      <span className="st st-m">Done</span>
                    </div>
                    <div className="mod done">
                      <span className="n">
                        <Icon name="check" className="ico" />
                      </span>
                      <div>
                        <b>Communication and consent</b>
                        <small>Completed</small>
                      </div>
                      <span className="st st-m">Done</span>
                    </div>
                    <div className="mod now">
                      <span className="n">3</span>
                      <div>
                        <b>Managing chronic conditions</b>
                        <small>Case-based workshop</small>
                      </div>
                      <span className="st st-v">In progress</span>
                    </div>
                    <div className="mod">
                      <span className="n">4</span>
                      <div>
                        <b>Digital records in practice</b>
                        <small>Hands-on session</small>
                      </div>
                      <span className="st st-b">Up next</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="float-chip fc-a">
              <span className="tile t-training">
                <Icon name="book" className="ico" />
              </span>
              <div>
                CPD hours logged<small>Added to your record</small>
              </div>
            </div>
            <div className="float-chip fc-b">
              <span className="tile t-research">
                <Icon name="users" className="ico" />
              </span>
              <div>
                Small-group practice<small>Led by an expert practitioner</small>
              </div>
            </div>
            <p className="note">Illustrative interface</p>
          </div>
        </div>
      </Hero>

      <section className="section tint" id="programmes" aria-labelledby="prog-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="prog-h">Programmes.</h2>
              <p className="lead">Four tracks that can be taken individually or combined into a programme for your organisation.</p>
            </div>
          </div>
          <div className="prog-grid">
            <article className="card">
              <span className="tile t-research">
                <Icon name="stetho" className="ico" />
              </span>
              <h3>Clinical skills workshops</h3>
              <p>Hands-on sessions that sharpen assessment, procedures and decision-making.</p>
              <ul>
                <li>Practical demonstrations</li>
                <li>Case-based discussion</li>
                <li>Supervised practice</li>
              </ul>
            </article>
            <article className="card">
              <span className="tile t-training">
                <Icon name="book" className="ico" />
              </span>
              <h3>Continuing professional development</h3>
              <p>Structured learning that keeps registered professionals current as guidance changes.</p>
              <ul>
                <li>Short courses</li>
                <li>Guideline updates</li>
                <li>Learning records</li>
              </ul>
            </article>
            <article className="card">
              <span className="tile t-digital">
                <Icon name="digital" className="ico" />
              </span>
              <h3>Digital health skills</h3>
              <p>Confident use of health records, telehealth and data in everyday practice.</p>
              <ul>
                <li>Electronic records</li>
                <li>Remote consultations</li>
                <li>Using data well</li>
              </ul>
            </article>
            <article className="card">
              <span className="tile t-coral">
                <Icon name="target" className="ico" />
              </span>
              <h3>Leadership and quality improvement</h3>
              <p>Skills for team leaders who want safer, more reliable care.</p>
              <ul>
                <li>Leading clinical teams</li>
                <li>Patient safety</li>
                <li>Improvement methods</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section white" aria-labelledby="fmt-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="fmt-h">Learn the way that works for your team.</h2>
            </div>
          </div>
          <div className="fmt-grid">
            <article className="card">
              <span className="tile t-training">
                <Icon name="users" className="ico" />
              </span>
              <h3>In person</h3>
              <p>Interactive workshops with experienced practitioners.</p>
            </article>
            <article className="card">
              <span className="tile t-research">
                <Icon name="sim" className="ico" />
              </span>
              <h3>Simulation-based</h3>
              <p>Practise high-stakes situations safely, then reflect and improve.</p>
            </article>
            <article className="card">
              <span className="tile t-digital">
                <Icon name="video" className="ico" />
              </span>
              <h3>Blended and online</h3>
              <p>Flexible learning that fits around shifts and travel.</p>
            </article>
            <article className="card">
              <span className="tile t-coral">
                <Icon name="building" className="ico" />
              </span>
              <h3>On site</h3>
              <p>Programmes delivered at your facility, built around your team.</p>
            </article>
          </div>
          <div className="roles" aria-label="Who our training is for">
            <span className="role">Doctors</span>
            <span className="role">Nurses and midwives</span>
            <span className="role">Pharmacists</span>
            <span className="role">Allied health professionals</span>
            <span className="role">Community health workers</span>
            <span className="role">Clinic managers</span>
          </div>
        </div>
      </section>

      <section className="section tint" aria-labelledby="trun-h">
        <div className="wrap split">
          <div className="sh">
            <h2 id="trun-h">How a programme comes together.</h2>
            <p className="lead">We start with your team's needs, not a standard syllabus.</p>
          </div>
          <div className="vsteps">
            <div className="vstep">
              <div className="num">1</div>
              <div>
                <h3>Understand your needs</h3>
                <p>We talk with your leaders and staff to find where skills and confidence matter most.</p>
              </div>
            </div>
            <div className="vstep">
              <div className="num">2</div>
              <div>
                <h3>Design the curriculum</h3>
                <p>We build sessions around real cases and the settings your team works in.</p>
              </div>
            </div>
            <div className="vstep">
              <div className="num">3</div>
              <div>
                <h3>Deliver and support</h3>
                <p>Expert-led teaching, with materials and coaching to help learning stick.</p>
              </div>
            </div>
            <div className="vstep">
              <div className="num">4</div>
              <div>
                <h3>Measure and follow up</h3>
                <p>We check what changed in practice and recommend what to learn next.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Page>
  )
}
