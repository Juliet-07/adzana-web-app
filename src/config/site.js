/** Contact details and company facts used across the site. Edit here once. */
export const site = {
  name: 'Adzana Healthcare',
  email: 'hamelmal@adzana.co',
  address: '37, KG 676 St, Kimihurura, Kigali',
  /**
   * Where the contact form is delivered. The site has no backend, so the form posts to FormSubmit, a free service
   * that forwards each message to `email` above. The first submission ever sent triggers an activation email to that
   * inbox: click "Activate Form" once and every later message arrives normally.
   */
  formEndpoint: 'https://formsubmit.co/ajax/hamelmal@adzana.co',
}

/** Opens the visitor's email app with a message addressed to Adzana. */
export const mailtoHref = (subject = 'Enquiry from the Adzana website') => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`

export const SERVICE_PATHS = ['/digital-solutions', '/training', '/research']
