import Page from '../components/Page'
import Hero from '../components/Hero'
import Icon from '../components/Icon'
import { site } from '../config/site'

export default function Terms() {
  return (
    <Page title="Terms of use | Adzana Healthcare">
      <Hero className="hero-sm dark" aria-labelledby="terms-h1">
        <div className="wrap">
          <h1 id="terms-h1" className="rise" tabIndex="-1">
            Terms of use
          </h1>
        </div>
      </Hero>
      <section className="section tint">
        <div className="wrap doc">
          <div className="draft">
            <Icon name="alert" className="ico" />
            <p>Placeholder page. Adzana's terms of use will be written with its legal advisers and published here before launch.</p>
          </div>
          <h2>What this page will cover</h2>
          <p>
            The terms for using this website and Adzana's services, including the limits of the general information published on this site.
          </p>
        </div>
      </section>
    </Page>
  )
}
