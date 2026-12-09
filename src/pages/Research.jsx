import { Link } from 'react-router-dom'
import Page from '../components/Page'
import Hero from '../components/Hero'
import Icon from '../components/Icon'
import { scrollToId } from '../lib/dom'

export default function Research() {
  return (
    <Page title="Research | Adzana Healthcare">
      <Hero className="hero-research dark" aria-labelledby="research-h1">
        <div className="wrap hero-grid">
          <div>
            <span className="pill rise" style={{ '--i': '0' }}>
              <i></i>Research
            </span>
            <h1 id="research-h1" className="rise" style={{ '--i': '1' }} tabIndex="-1">
              Evidence that helps healthcare systems improve.
            </h1>
            <p className="lead rise" style={{ '--i': '2' }}>
              We carry out practical research on how healthcare systems work, what helps them improve, and which tools and training make a
              real difference.
            </p>
            <div className="actions rise" style={{ '--i': '3' }}>
              <Link to="/contact" state={{ interest: 'Research' }} className="btn btn-white">
                Discuss a study
              </Link>
              <button onClick={() => scrollToId('areas')} className="btn btn-glass">
                What we research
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
                <span className="t">Evidence workspace</span>
              </div>
              <div className="app-body">
                <div className="app-side">
                  <span className="on">
                    <Icon name="chart" className="ico" />
                  </span>
                  <span>
                    <Icon name="file" className="ico" />
                  </span>
                  <span>
                    <Icon name="users" className="ico" />
                  </span>
                  <span>
                    <Icon name="link" className="ico" />
                  </span>
                  <span>
                    <Icon name="shield" className="ico" />
                  </span>
                </div>
                <div className="app-main">
                  <div className="kpis">
                    <div className="kpi">
                      <small>Active studies</small>
                      <b>3</b>
                      <em>+1</em>
                    </div>
                    <div className="kpi">
                      <small>Datasets</small>
                      <b>12</b>
                    </div>
                    <div className="kpi">
                      <small>Evidence briefs</small>
                      <b>5</b>
                    </div>
                  </div>
                  <div className="panel">
                    <h4>
                      Findings so far <small>Draft</small>
                    </h4>
                    <svg className="chart" viewBox="0 0 320 96" preserveAspectRatio="none">
                      <rect x="0" y="58" width="24" height="38" rx="6" fill="url(#gMB)" />
                      <rect x="38" y="44" width="24" height="52" rx="6" fill="url(#gMB)" />
                      <rect x="76" y="52" width="24" height="44" rx="6" fill="url(#gMB)" />
                      <rect x="114" y="30" width="24" height="66" rx="6" fill="url(#gBV)" />
                      <rect x="152" y="38" width="24" height="58" rx="6" fill="url(#gBV)" />
                      <rect x="190" y="18" width="24" height="78" rx="6" fill="url(#gBV)" />
                      <rect x="228" y="26" width="24" height="70" rx="6" fill="url(#gVC)" />
                      <rect x="266" y="8" width="24" height="88" rx="6" fill="url(#gVC)" />
                    </svg>
                  </div>
                  <div className="panel">
                    <h4>
                      Study stages <small>Health systems study</small>
                    </h4>
                    <div className="mod done">
                      <span className="n">
                        <Icon name="check" className="ico" />
                      </span>
                      <div>
                        <b>Define the question</b>
                        <small>Completed</small>
                      </div>
                      <span className="st st-m">Done</span>
                    </div>
                    <div className="mod now">
                      <span className="n">2</span>
                      <div>
                        <b>Collect and analyse data</b>
                        <small>In progress</small>
                      </div>
                      <span className="st st-v">Active</span>
                    </div>
                    <div className="mod">
                      <span className="n">3</span>
                      <div>
                        <b>Share findings</b>
                        <small>Briefing for partners</small>
                      </div>
                      <span className="st st-b">Up next</span>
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
                Data protected<small>Privacy-first handling</small>
              </div>
            </div>
            <div className="float-chip fc-b">
              <span className="tile t-digital">
                <Icon name="file" className="ico" />
              </span>
              <div>
                Evidence brief ready<small>Shared with partners</small>
              </div>
            </div>
            <p className="note">Illustrative interface</p>
          </div>
        </div>
      </Hero>

      <section className="section tint" id="areas" aria-labelledby="areas-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="areas-h">What we research.</h2>
              <p className="lead">Practical questions that help health systems, programmes and teams decide what to do next.</p>
            </div>
          </div>
          <div className="prog-grid">
            <article className="card">
              <span className="tile t-research">
                <Icon name="layers" className="ico" />
              </span>
              <h3>Health systems research</h3>
              <p>How services are organised, funded and delivered, and where the bottlenecks are.</p>
              <ul>
                <li>Service delivery and access</li>
                <li>Workforce and resources</li>
                <li>Information flow and decision-making</li>
              </ul>
            </article>
            <article className="card">
              <span className="tile t-training">
                <Icon name="target" className="ico" />
              </span>
              <h3>Implementation research</h3>
              <p>How promising approaches perform when they are put into practice in real settings.</p>
              <ul>
                <li>Barriers and enablers</li>
                <li>Adapting to local context</li>
                <li>Scaling what works</li>
              </ul>
            </article>
            <article className="card">
              <span className="tile t-digital">
                <Icon name="digital" className="ico" />
              </span>
              <h3>Digital health evaluation</h3>
              <p>Whether a digital tool improves access, quality or efficiency, and for whom.</p>
              <ul>
                <li>Usability and uptake</li>
                <li>Effect on workload and outcomes</li>
                <li>Cost and sustainability</li>
              </ul>
            </article>
            <article className="card">
              <span className="tile t-coral">
                <Icon name="book" className="ico" />
              </span>
              <h3>Workforce and training evaluation</h3>
              <p>What changes in practice after training, and what helps new skills last.</p>
              <ul>
                <li>Skills and confidence</li>
                <li>Changes in practice</li>
                <li>Follow-up over time</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section white" aria-labelledby="rp-h">
        <div className="wrap two">
          <div className="sh">
            <h2 id="rp-h">Research built to be used.</h2>
            <p className="lead">
              Good evidence only helps if it reaches the people who can act on it. We design every study with that in mind.
            </p>
          </div>
          <ul className="principles">
            <li>
              <span className="tile t-research">
                <Icon name="target" className="ico" />
              </span>
              <div>
                <b>Rigorous methods</b>
                <p>Clear questions, sound design and honest reporting of what the data shows.</p>
              </div>
            </li>
            <li>
              <span className="tile t-digital">
                <Icon name="users" className="ico" />
              </span>
              <div>
                <b>Built for decisions</b>
                <p>We start from the choices managers and policymakers face, not from the literature alone.</p>
              </div>
            </li>
            <li>
              <span className="tile t-training">
                <Icon name="message" className="ico" />
              </span>
              <div>
                <b>Shared in plain language</b>
                <p>Findings come as briefs, dashboards and workshops people can use straight away.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section tint" aria-labelledby="rrun-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="rrun-h">How a study runs.</h2>
            </div>
          </div>
          <div className="steps s-research">
            <div className="step">
              <div className="num">1</div>
              <h3>Define the question</h3>
              <p>We agree what you need to know and what decision the answer will inform.</p>
            </div>
            <div className="step">
              <div className="num">2</div>
              <h3>Design the study</h3>
              <p>We choose methods that fit your setting, resources and timeline.</p>
            </div>
            <div className="step">
              <div className="num">3</div>
              <h3>Collect and analyse</h3>
              <p>We gather data carefully and analyse it with clear, checkable methods.</p>
            </div>
            <div className="step">
              <div className="num">4</div>
              <h3>Share and apply</h3>
              <p>We present findings in formats your team can act on, and support next steps.</p>
            </div>
          </div>
          <h3 style={{ marginTop: '64px' }}>What you receive</h3>
          <div className="roles" style={{ marginTop: '18px' }}>
            <span className="role">Evidence briefs</span>
            <span className="role">Evaluation reports</span>
            <span className="role">Policy recommendations</span>
            <span className="role">Dashboards and datasets</span>
            <span className="role">Workshops and presentations</span>
          </div>
        </div>
      </section>

      <section className="section band dark" aria-labelledby="rstd-h">
        <div
          className="aurora"
          aria-hidden="true"
          style={{ '--a1': 'var(--mint-500)', '--a2': 'var(--blue-500)', '--a3': 'var(--mint-300)', '--a4': 'var(--violet-500)' }}
        >
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </div>
        <div className="wrap">
          <div className="sh">
            <h2 id="rstd-h">Our research standards.</h2>
          </div>
          <div className="sec-grid" style={{ gridTemplateColumns: 'repeat(3,minmax(0,1fr))' }}>
            <div className="sg">
              <span className="tile t-research">
                <Icon name="shield" className="ico" />
              </span>
              <h3>Ethical by default</h3>
              <p>We follow ethical research practice and respect the people who take part.</p>
            </div>
            <div className="sg">
              <span className="tile t-digital">
                <Icon name="lock" className="ico" />
              </span>
              <h3>Privacy protected</h3>
              <p>We collect only the data a study needs and handle it as confidential.</p>
            </div>
            <div className="sg">
              <span className="tile t-training">
                <Icon name="file" className="ico" />
              </span>
              <h3>Transparent methods</h3>
              <p>We explain how we reached our conclusions, including the limits of the evidence.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section white" aria-labelledby="rfaq-h">
        <div className="wrap">
          <div className="sec-top">
            <div className="sh">
              <h2 id="rfaq-h">Questions you may have.</h2>
            </div>
          </div>
          <div className="faq">
            <details>
              <summary>
                Who can commission research?
                <Icon name="chevron" className="ico" aria-hidden="true" />
              </summary>
              <p>
                Health ministries, hospitals and clinics, NGOs, universities and funders can all work with us. Contact us to discuss your
                question.
              </p>
            </details>
            <details>
              <summary>
                How do you protect participant data?
                <Icon name="chevron" className="ico" aria-hidden="true" />
              </summary>
              <p>
                We treat study data as confidential, collect only what a study needs and follow applicable ethical and data-protection
                requirements.
              </p>
            </details>
            <details>
              <summary>
                Will findings be published?
                <Icon name="chevron" className="ico" aria-hidden="true" />
              </summary>
              <p>That depends on the study and your agreement. Where possible we share findings openly so others can learn from them.</p>
            </details>
            <details>
              <summary>
                Can you work with our university or institute?
                <Icon name="chevron" className="ico" aria-hidden="true" />
              </summary>
              <p>Yes. We welcome collaboration with academic and research partners, and we can combine our work with yours.</p>
            </details>
          </div>
        </div>
      </section>
    </Page>
  )
}
