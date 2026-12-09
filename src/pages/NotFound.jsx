import { Link } from 'react-router-dom'
import Page from '../components/Page'
import Hero from '../components/Hero'

export default function NotFound() {
  return (
    <Page title="Page not found | Adzana Healthcare">
      <Hero className="hero-sm dark" aria-labelledby="nf-h1">
        <div className="wrap">
          <h1 id="nf-h1" className="rise" tabIndex="-1">
            We can't find that page.
          </h1>
          <p className="lead rise" style={{ '--i': '1' }}>
            The link may be out of date. Head back to the home page to find what you need.
          </p>
          <div className="actions">
            <Link to="/" className="btn btn-white">
              Back to home
            </Link>
          </div>
        </div>
      </Hero>
    </Page>
  )
}
