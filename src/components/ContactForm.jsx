import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Icon from './Icon'
import { site } from '../config/site'

const interests = ['Digital solutions', 'Professional training', 'Research', 'A partnership', 'Something else']

const rules = {
  name: { msg: 'Enter your name.', ok: (v) => v.trim().length > 0 },
  email: { msg: 'Enter an email address we can reply to, like name@example.com.', ok: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
  message: { msg: 'Write a short message so we know how to help.', ok: (v) => v.trim().length > 0 },
}
const empty = { name: '', email: '', org: '', message: '' }

/**
 * Enquiry form. There is no backend yet: on submit it opens the visitor's email app
 * with the message ready to send. Swap `handleSend` for an API call when one exists.
 */
export default function ContactForm() {
  const location = useLocation()
  const [interest, setInterest] = useState(location.state?.interest || interests[0])
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [sent, setSent] = useState(null) // first name once sent
  const refs = { name: useRef(null), email: useRef(null), message: useRef(null) }

  // The "Choose a starting point" links pass their topic in router state
  useEffect(() => {
    if (location.state?.interest) setInterest(location.state.interest)
  }, [location.state])

  const check = (key, value = values[key]) => {
    const ok = rules[key].ok(value)
    setErrors((e) => ({ ...e, [key]: ok ? '' : rules[key].msg }))
    return ok
  }

  const onChange = (key) => (e) => {
    const v = e.target.value
    setValues((s) => ({ ...s, [key]: v }))
    if (errors[key]) check(key, v)
  }

  const handleSend = (e) => {
    e.preventDefault()
    setStatus('')
    let firstBad = null
    for (const key of Object.keys(rules)) {
      if (!check(key) && !firstBad) firstBad = key
    }
    if (firstBad) {
      setStatus('Check the highlighted fields and try again.')
      refs[firstBad].current?.focus()
      return
    }
    const body =
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}` +
      (values.org.trim() ? `\nOrganisation: ${values.org.trim()}` : '') +
      `\nInterested in: ${interest}\n\n${values.message.trim()}`
    const href = `mailto:${site.email}?subject=${encodeURIComponent('Enquiry: ' + interest)}&body=${encodeURIComponent(body)}`
    setSent(values.name.trim().split(' ')[0])
    window.location.href = href
  }

  const reset = () => {
    setValues(empty)
    setErrors({})
    setStatus('')
    setSent(null)
  }

  const field = (key, id) => ({
    id,
    name: key,
    value: values[key],
    onChange: onChange(key),
    onBlur: () => check(key),
    ref: refs[key],
    'aria-invalid': errors[key] ? 'true' : 'false',
    'aria-describedby': `e-${key}`,
  })

  return (
    <div className="form">
      <form id="form" noValidate hidden={sent !== null} onSubmit={handleSend}>
        <h2>Send us a message</h2>
        <p className="muted">We'll use your details only to reply to this enquiry.</p>
        <div className="fgrid">
          <fieldset className="field full">
            <legend>What can we help with?</legend>
            <div className="chips-in">
              {interests.map((i) => (
                <label className="chip-in" key={i}>
                  <input type="radio" name="interest" value={i} checked={interest === i} onChange={() => setInterest(i)} />
                  <span>{i}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="field">
            <label htmlFor="f-name">Your name</label>
            <input type="text" autoComplete="name" {...field('name', 'f-name')} />
            <span className="err" id="e-name" aria-live="polite">
              {errors.name}
            </span>
          </div>
          <div className="field">
            <label htmlFor="f-email">Email address</label>
            <input type="email" autoComplete="email" {...field('email', 'f-email')} />
            <span className="err" id="e-email" aria-live="polite">
              {errors.email}
            </span>
          </div>
          <div className="field full">
            <label htmlFor="f-org">
              Organisation <small>(optional)</small>
            </label>
            <input id="f-org" name="org" type="text" autoComplete="organization" value={values.org} onChange={onChange('org')} />
          </div>
          <div className="field full">
            <label htmlFor="f-msg">How can we help?</label>
            <textarea {...field('message', 'f-msg')} />
            <span className="err" id="e-message" aria-live="polite">
              {errors.message}
            </span>
          </div>
        </div>
        <div className="form-foot">
          <button className="btn btn-grad" type="submit">
            Send message
          </button>
          <p className={`status${status ? ' bad' : ''}`} id="status" role="status">
            {status}
          </p>
        </div>
      </form>

      <div className={`sent${sent !== null ? ' show' : ''}`} id="sent" role="status" tabIndex={-1}>
        <span className="tile">
          <Icon name="check" />
        </span>
        <h3>
          Thank you, <span>{sent || 'friend'}</span>.
        </h3>
        <p>
          Your email app should now open with your message ready to send. If it doesn't, write to us directly at{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <button className="btn btn-outline" type="button" onClick={reset}>
          Send another message
        </button>
      </div>
    </div>
  )
}
