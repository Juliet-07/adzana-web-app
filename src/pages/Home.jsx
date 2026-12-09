import { Link } from 'react-router-dom'
import Page from '../components/Page'
import Hero from '../components/Hero'
import Icon from '../components/Icon'
import LogoSlots from '../components/LogoSlots'
import ProjectCard from '../components/ProjectCard'
import LoopSection from '../components/LoopSection'
import { scrollToId, trackPointer } from '../lib/dom'
import { projects } from '../data/projects'

export default function Home() {
  return (
    <Page title="Adzana Healthcare | Digital tools for healthcare systems">
      <Hero className="hero-home dark" aria-labelledby="home-h1">
        <div className="wrap hero-grid">
          <div>
            <span className="pill rise" style={{ '--i': '0' }}>
              <i></i>Digital tools for healthcare systems
            </span>
            <h1 id="home-h1" className="rise" style={{ '--i': '1' }} tabIndex="-1">
              <span className="ln">Tools to run the systems.</span> <span className="ln">Skills to deliver care.</span>
              <span className="ln">Evidence to improve it.</span>
            </h1>
            <p className="lead rise" style={{ '--i': '2' }}>
              We build digital tools for healthcare systems, backed by training and research.
            </p>
            <div className="actions rise" style={{ '--i': '3' }}>
              <button onClick={() => scrollToId('practices')} className="btn btn-white">
                Explore our services
              </button>
              <Link to="/contact" className="btn btn-glass">
                Talk to our team
              </Link>
            </div>
            {/* <p className="scope rise" style={{ '--i': '4' }}>
              <Icon name="building" className="ico" />
              <span>We work with health ministries, hospitals and partners. We don't provide care to individual patients.</span>
            </p> */}
          </div>

          <div className="stage-wrap">
            <div className="stage" id="stage" aria-hidden="true">
              <div className="stage-mark mark-wrap">
                <div className="mark-fill"></div>
              </div>

              <div className="gcard gc-digital">
                <div className="gc-head">
                  <span className="tile t-digital">
                    <Icon name="digital" className="ico" />
                  </span>
                  <div>
                    <b>Digital solutions</b>
                    <small>Facility dashboard</small>
                  </div>
                </div>
                <svg className="gc-chart" viewBox="0 0 200 64" preserveAspectRatio="none">
                  <path d="M0 48C16 44 26 52 42 38S70 14 90 26 122 48 142 28 176 10 200 6V64H0Z" fill="url(#gAreaB)" />
                  <path
                    d="M0 48C16 44 26 52 42 38S70 14 90 26 122 48 142 28 176 10 200 6"
                    fill="none"
                    stroke="url(#gSpec)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <div className="gc-row">
                  <div>
                    <b>18</b>
                    <small>Facilities online</small>
                  </div>
                  <div>
                    <b>142</b>
                    <small>Reports in</small>
                  </div>
                </div>
              </div>

              <div className="gcard gc-training">
                <div className="gc-head">
                  <span className="tile t-training">
                    <Icon name="training" className="ico" />
                  </span>
                  <div>
                    <b>Training</b>
                    <small>Skills pathway</small>
                  </div>
                </div>
                <div className="ring">
                  <svg viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="9" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="url(#gVC)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray="251.3"
                      strokeDashoffset="70.4"
                      transform="rotate(-90 50 50)"
                    />
                    <text
                      x="50"
                      y="56"
                      textAnchor="middle"
                      fill="#fff"
                      fontSize="20"
                      fontWeight="600"
                      fontFamily="Sora Variable,Sora,sans-serif"
                    >
                      72%
                    </text>
                  </svg>
                  <div>
                    <b>Module 3 of 5</b>
                    <small>Digital health skills</small>
                  </div>
                </div>
              </div>

              <div className="gcard gc-research">
                <div className="gc-head">
                  <span className="tile t-research">
                    <Icon name="research" className="ico" />
                  </span>
                  <div>
                    <b>Research</b>
                    <small>Systems evidence</small>
                  </div>
                  <span className="chip-ok">Findings ready</span>
                </div>
                <div className="ck">
                  <span className="dot">
                    <Icon name="check" className="ico" />
                  </span>
                  Question defined
                </div>
                <div className="ck">
                  <span className="dot">
                    <Icon name="check" className="ico" />
                  </span>
                  Data collected and analysed
                </div>
                <div className="ck next">
                  <span className="dot">
                    <Icon name="clock" className="ico" />
                  </span>
                  Recommendations in draft
                </div>
                <svg className="pulse" viewBox="0 0 260 40" aria-hidden="true">
                  <rect x="0" y="26" width="22" height="14" rx="5" fill="url(#gMB)" />
                  <rect x="34" y="18" width="22" height="22" rx="5" fill="url(#gMB)" />
                  <rect x="68" y="22" width="22" height="18" rx="5" fill="url(#gMB)" />
                  <rect x="102" y="10" width="22" height="30" rx="5" fill="url(#gBV)" />
                  <rect x="136" y="14" width="22" height="26" rx="5" fill="url(#gBV)" />
                  <rect x="170" y="4" width="22" height="36" rx="5" fill="url(#gVC)" />
                  <rect x="204" y="8" width="22" height="32" rx="5" fill="url(#gVC)" />
                  <rect x="238" y="0" width="22" height="40" rx="5" fill="url(#gVC)" />
                </svg>
              </div>
              <p className="stage-note">Illustrative interface</p>
            </div>
          </div>
        </div>
      </Hero>

      <section className="section tint" id="practices" aria-labelledby="practices-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="practices-h">Three practices. One goal: stronger healthcare systems.</h2>
              <p className="lead">Each practice stands on its own, and each makes the other two more effective.</p>
            </div>
          </div>
          <div className="pillars">
            <Link to="/digital-solutions" onPointerMove={trackPointer} className="pillar p-digital">
              <span className="tile">
                <Icon name="digital" className="ico" />
              </span>
              <svg className="ghost" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#i-digital" />
              </svg>
              <h3>Digital solutions</h3>
              <p>Software and data tools that help healthcare systems run smoothly, designed with the people who use them.</p>
              <ul>
                <li className="tick">
                  <Icon name="check" className="ico" />
                  Digital tools to improve health systems
                </li>
                <li className="tick">
                  <Icon name="check" className="ico" />
                  Domain Expertise
                </li>
                <li className="tick">
                  <Icon name="check" className="ico" />
                  AI powered healthcare solutions
                </li>
              </ul>
              <span className="link-arrow">
                Explore digital solutions{' '}
                <span className="circ">
                  <Icon name="arrow" className="ico" />
                </span>
              </span>
            </Link>
            <Link to="/training" onPointerMove={trackPointer} className="pillar p-training">
              <span className="tile">
                <Icon name="training" className="ico" />
              </span>
              <svg className="ghost" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#i-training" />
              </svg>
              <h3>Professional training</h3>
              <p>Practical programmes that build clinical skill and digital confidence across the health workforce.</p>
              <ul>
                <li className="tick">
                  <Icon name="check" className="ico" />
                  Clinical skills workshops
                </li>
                <li className="tick">
                  <Icon name="check" className="ico" />
                  Continuing professional development
                </li>
                <li className="tick">
                  <Icon name="check" className="ico" />
                  Programmes for organisations
                </li>
              </ul>
              <span className="link-arrow">
                Explore training{' '}
                <span className="circ">
                  <Icon name="arrow" className="ico" />
                </span>
              </span>
            </Link>
            <Link to="/research" onPointerMove={trackPointer} className="pillar p-research">
              <span className="tile">
                <Icon name="research" className="ico" />
              </span>
              <svg className="ghost" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#i-research" />
              </svg>
              <h3>Research</h3>
              <p>Evidence on what works in healthcare systems, so decisions rest on data, not guesswork.</p>
              <ul>
                <li className="tick">
                  <Icon name="check" className="ico" />
                  Health systems and implementation research
                </li>
                <li className="tick">
                  <Icon name="check" className="ico" />
                  Evaluation of digital health and training
                </li>
                <li className="tick">
                  <Icon name="check" className="ico" />
                  Evidence briefs and analysis
                </li>
              </ul>
              <span className="link-arrow">
                Explore research{' '}
                <span className="circ">
                  <Icon name="arrow" className="ico" />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <LoopSection />

      <section className="section white" aria-labelledby="aud-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="aud-h">Built for everyone in the health system.</h2>
              <p className="lead">From national planners to frontline staff. The tags show which practices serve each group.</p>
            </div>
          </div>
          <div className="aud-grid">
            <article className="card">
              <span className="tile t-digital">
                <Icon name="layers" className="ico" />
              </span>
              <h3>Ministries and health authorities</h3>
              <p>Digital systems, workforce development and evidence to support planning, policy and delivery.</p>
              <div className="chips">
                <span className="pc pc-d">Digital</span>
                <span className="pc pc-t">Training</span>
                <span className="pc pc-r">Research</span>
              </div>
            </article>
            <article className="card">
              <span className="tile t-training">
                <Icon name="building" className="ico" />
              </span>
              <h3>Hospitals and clinics</h3>
              <p>Systems and staff development that help facilities deliver reliable, high-quality services.</p>
              <div className="chips">
                <span className="pc pc-d">Digital</span>
                <span className="pc pc-t">Training</span>
              </div>
            </article>
            <article className="card">
              <span className="tile t-coral">
                <Icon name="users" className="ico" />
              </span>
              <h3>Health professionals</h3>
              <p>Training and software that fit a working day and respect your expertise.</p>
              <div className="chips">
                <span className="pc pc-d">Digital</span>
                <span className="pc pc-t">Training</span>
              </div>
            </article>
            <article className="card">
              <span className="tile t-research">
                <Icon name="globe" className="ico" />
              </span>
              <h3>Universities, NGOs and funders</h3>
              <p>Joint studies, evaluation and programmes that strengthen healthcare systems at scale.</p>
              <div className="chips">
                <span className="pc pc-r">Research</span>
                <span className="pc pc-d">Digital</span>
                <span className="pc pc-t">Training</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section white" style={{ paddingBlock: '0 clamp(56px,7vw,96px)' }} aria-label="What we bring">
        <div className="wrap">
          <div className="photo-band">
            <div className="mark-ghost" aria-hidden="true"></div>
            <p>
              <span>Designed with health professionals.</span>
              <span>Built to connect with your systems.</span>
              <span>Made to be reliable.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="section tint" id="projects-preview" aria-labelledby="proj-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="proj-h">Projects.</h2>
              <p className="lead">A look at the kind of work we deliver with partners across digital solutions, training and research.</p>
            </div>
            <Link to="/projects" className="btn btn-outline">
              See all projects
            </Link>
          </div>
          <div className="proj-grid">
            {projects.slice(0, 3).map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section white" id="partners-preview" aria-labelledby="part-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="part-h">Partners.</h2>
              <p className="lead">We work with organisations that share our goal of stronger healthcare systems.</p>
            </div>
            <div className="actions" style={{ marginTop: '0' }}>
              <Link to="/partners" className="btn btn-outline">
                Meet our partners
              </Link>
              <Link to="/contact" state={{ interest: 'A partnership' }} className="btn btn-grad">
                Become a partner
              </Link>
            </div>
          </div>

          <div className="logos">
            <LogoSlots count={6} />
          </div>
        </div>
      </section>

      <section className="section tint" aria-labelledby="how-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="how-h">How we work.</h2>
              <p className="lead">Four principles guide every system we build, course we teach and study we run.</p>
            </div>
          </div>
          <div className="bento">
            <article className="cell c1">
              <span className="tile t-coral">
                <Icon name="heart" className="ico" />
              </span>
              <h3>People come first.</h3>
              <p>
                Every system we build, course we teach and study we run is judged by what it does for the people who deliver and receive
                care. When a decision is hard, that is the question we return to.
              </p>
              <svg className="pulse-big" viewBox="0 0 400 110" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M0 62H130l12-10 10 10 13-40 17 82 13-40h8H400"
                  fill="none"
                  stroke="url(#gSpec)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </article>
            <article className="cell c2">
              <span className="tile t-digital">
                <Icon name="target" className="ico" />
              </span>
              <h3>Built to be used.</h3>
              <p>
                If health workers can't use it on a busy shift, we haven't finished building it. We design with them, test in real workflows
                and keep improving after launch.
              </p>
            </article>
            <article className="cell c3">
              <span className="tile t-research">
                <Icon name="research" className="ico" />
              </span>
              <h3>Evidence-led.</h3>
              <p>We test what we build, measure what changes and share what we learn.</p>
            </article>
            <article className="cell c4">
              <span className="tile t-training">
                <Icon name="lock" className="ico" />
              </span>
              <h3>Private by design.</h3>
              <p>Health information is personal. We protect it from the first line of code.</p>
            </article>
          </div>
        </div>
      </section>
    </Page>
  )
}
