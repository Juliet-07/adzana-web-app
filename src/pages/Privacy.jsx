import Page from '../components/Page'
import Hero from '../components/Hero'
import Icon from '../components/Icon'

export default function Privacy() {
  return (
    <Page title="Privacy policy | Adzana Healthcare">
      <Hero className="hero-sm dark" aria-labelledby="privacy-h1">
        <div className="wrap">
          <h1 id="privacy-h1" className="rise" tabIndex="-1">
            Privacy policy
          </h1>
        </div>
      </Hero>
      <section className="section tint">
        <div className="wrap doc">
          <div className="draft">
            <Icon name="alert" className="ico" />
            <p>Placeholder page. Adzana's privacy policy will be written with its legal advisers and published here before launch.</p>
          </div>
          <h2>What this page will cover</h2>
          <p>
            How Adzana collects, uses and protects personal and health information, the rights people have over their data, and how to
            contact us with privacy questions.
          </p>
        </div>
      </section>
    </Page>
  )
}
