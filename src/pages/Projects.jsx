import { useState } from 'react'
import Page from '../components/Page'
import Hero from '../components/Hero'
import Icon from '../components/Icon'
import ProjectCard from '../components/ProjectCard'
import { filters, projects } from '../data/projects'

export default function Projects() {
  const [active, setActive] = useState('all')
  const visible = projects.filter((p) => active === 'all' || p.cat === active)

  return (
    <Page title="Projects | Adzana Healthcare">
      <Hero
        className="hero-sm dark"
        style={{ '--a1': 'var(--blue-500)', '--a2': 'var(--violet-500)', '--a3': 'var(--coral-500)', '--a4': 'var(--mint-500)' }}
        aria-labelledby="projects-h1"
      >
        <div className="wrap">
          <span className="pill rise" style={{ '--i': '0' }}>
            <i></i>Projects
          </span>
          <h1 id="projects-h1" className="rise" style={{ '--i': '1' }} tabIndex="-1">
            Projects that put stronger systems into practice.
          </h1>
          <p className="lead rise" style={{ '--i': '2' }}>
            A selection of the digital, training and research work Adzana delivers with partners.
          </p>
        </div>
      </Hero>

      <section className="section tint" aria-label="Projects">
        <div className="wrap">
          <div className="draft" style={{ margin: '0 0 32px' }}>
            <Icon name="alert" className="ico" />
            <p>Sample projects are shown for design review. Adzana's real projects, partners and results will replace them.</p>
          </div>
          <div className="filters" role="group" aria-label="Filter projects by practice">
            {filters.map((f) => (
              <button key={f.key} className="filter" aria-pressed={active === f.key} onClick={() => setActive(f.key)}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="proj-grid" id="projGrid">
            {visible.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </div>
        </div>
      </section>
    </Page>
  )
}
