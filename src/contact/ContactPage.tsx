import { useState, type FormEvent } from 'react'
import { useI18n } from '../i18n/I18nContext'
import type { MessageKey } from '../i18n'
import { CONTACT_EMAIL, CONTACT_MAILTO, isValidEmail, submitContactForm } from './submit'
import './contact.css'

type Status = 'idle' | 'loading' | 'success' | 'error'

type FieldErrors = {
  name?: MessageKey
  email?: MessageKey
  message?: MessageKey
}

export function ContactPage() {
  const { tx } = useI18n()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [honey, setHoney] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  const validate = (): FieldErrors => {
    const next: FieldErrors = {}
    if (!name.trim()) next.name = 'contactErrorName'
    if (!email.trim()) next.email = 'contactErrorEmailRequired'
    else if (!isValidEmail(email)) next.email = 'contactErrorEmail'
    if (!message.trim()) next.message = 'contactErrorMessage'
    return next
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'loading') return

    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle')
      return
    }

    setStatus('loading')
    try {
      await submitContactForm({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || tx('contactSubjectDefault'),
        message: message.trim(),
        honey,
      })
      setStatus('success')
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
      setHoney('')
      setErrors({})
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="contact-page">
      <header className="card contact-hero">
        <p className="eyebrow">{tx('contactEyebrow')}</p>
        <h1>{tx('contactTitle')}</h1>
        <p className="muted">{tx('contactLead')}</p>
        <p className="contact-owner">{tx('contactOwner')}</p>
      </header>

      <div className="contact-layout">
        <form className="card contact-form" onSubmit={onSubmit} noValidate data-testid="contact-form">
          <label className="contact-field">
            <span>
              {tx('contactName')} <em>{tx('contactRequired')}</em>
            </span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={tx('contactNamePlaceholder')}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-error-name' : undefined}
              data-testid="contact-name"
            />
            {errors.name && (
              <small id="contact-error-name" className="contact-field-error">
                {tx(errors.name)}
              </small>
            )}
          </label>

          <label className="contact-field">
            <span>
              {tx('contactEmail')} <em>{tx('contactRequired')}</em>
            </span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={tx('contactEmailPlaceholder')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-error-email' : undefined}
              data-testid="contact-email"
            />
            {errors.email && (
              <small id="contact-error-email" className="contact-field-error">
                {tx(errors.email)}
              </small>
            )}
          </label>

          <label className="contact-field">
            <span>
              {tx('contactSubject')} <em>{tx('contactOptional')}</em>
            </span>
            <input
              type="text"
              name="subject"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder={tx('contactSubjectPlaceholder')}
              data-testid="contact-subject"
            />
          </label>

          <label className="contact-field">
            <span>
              {tx('contactMessage')} <em>{tx('contactRequiredFeminine')}</em>
            </span>
            <textarea
              name="message"
              rows={7}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={tx('contactMessagePlaceholder')}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-error-message' : undefined}
              data-testid="contact-message"
            />
            {errors.message && (
              <small id="contact-error-message" className="contact-field-error">
                {tx(errors.message)}
              </small>
            )}
          </label>

          <label className="contact-honey" aria-hidden="true">
            <span>{tx('contactHoney')}</span>
            <input
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              value={honey}
              onChange={(event) => setHoney(event.target.value)}
            />
          </label>

          <button type="submit" className="primary" disabled={status === 'loading'} data-testid="contact-submit">
            {status === 'loading' ? tx('contactSending') : tx('contactSend')}
          </button>

          {status === 'loading' && (
            <p className="contact-status" role="status" data-testid="contact-status-loading">
              {tx('contactSending')}
            </p>
          )}
          {status === 'success' && (
            <p className="contact-status good" role="status" data-testid="contact-status-success">
              {tx('contactSuccess')}
            </p>
          )}
          {status === 'error' && (
            <p className="contact-status bad" role="alert" data-testid="contact-status-error">
              {tx('contactError')}
            </p>
          )}
        </form>

        <aside className="card contact-aside">
          <h2>{tx('contactDirect')}</h2>
          <p className="muted">{tx('contactDirectLead')}</p>
          <a className="contact-mailto" href={CONTACT_MAILTO} data-testid="contact-mailto">
            {CONTACT_EMAIL}
          </a>
        </aside>
      </div>
    </section>
  )
}
