import React, { useState, useEffect, useRef } from 'react'
import emailjs from 'emailjs-com'

const initial = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const successRef = useRef(null)

  useEffect(() => {
    validateForm()
  }, [form])

  function validateForm() {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    else if (form.name.trim().length < 2) e.name = 'Name must be at least 2 characters.'

    if (!form.email.trim()) e.email = 'Email is required.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid email.'

    if (!form.subject.trim()) e.subject = 'Subject is required.'
    else if (form.subject.trim().length < 3) e.subject = 'Subject must be at least 3 characters.'

    if (!form.message.trim()) e.message = 'Message is required.'
    else if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters.'

    setErrors(e)
    return e
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleBlur(e) {
    const { name } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    setTouched({ name: true, email: true, subject: true, message: true })
    const e = validateForm()
    if (Object.keys(e).length) return

    setStatus('sending')

    try {
      // Ready-to-copy EmailJS example
      // Replace the placeholders below with your EmailJS values:
      // SERVICE_ID -> service_xxxxxx
      // TEMPLATE_ID -> template_xxxxxx
      // USER_ID -> user_xxxxxx (optional)
      const templateParams = {
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message
      }

      await emailjs.send('service_xxxxxx', 'template_xxxxxx', templateParams, 'user_xxxxxx')

      setStatus('success')
      setForm(initial)

      // focus on success for screen readers
      setTimeout(() => successRef.current?.focus(), 100)
    } catch (err) {
      console.error('Email send error', err)
      setStatus('error')
    }
  }

  return (
    <section aria-labelledby="contact-heading" className="container" data-testid="contact-page">
      <h2 id="contact-heading">Contact</h2>

      <form className="form" onSubmit={handleSubmit} noValidate data-testid="contact-form">
        <div className="form-grid">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'error-name' : undefined}
            data-testid="input-name"
            required
          />
          {touched.name && errors.name && (
            <div id="error-name" role="alert" aria-live="polite" className="error" data-testid="error-name">{errors.name}</div>
          )}

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'error-email' : undefined}
            data-testid="input-email"
            required
          />
          {touched.email && errors.email && (
            <div id="error-email" role="alert" aria-live="polite" className="error" data-testid="error-email">{errors.email}</div>
          )}

          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.subject ? 'true' : 'false'}
            aria-describedby={errors.subject ? 'error-subject' : undefined}
            data-testid="input-subject"
            required
          />
          {touched.subject && errors.subject && (
            <div id="error-subject" role="alert" aria-live="polite" className="error" data-testid="error-subject">{errors.subject}</div>
          )}

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="6"
            value={form.message}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.message ? 'true' : 'false'}
            aria-describedby={errors.message ? 'error-message' : undefined}
            data-testid="input-message"
            required
          />
          {touched.message && errors.message && (
            <div id="error-message" role="alert" aria-live="polite" className="error" data-testid="error-message">{errors.message}</div>
          )}
        </div>

        <div className="form-actions">
          <button
            type="submit"
            disabled={status === 'sending'}
            data-testid="submit-button"
          >
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>
        </div>

        {status === 'success' && (
          <div
            tabIndex={-1}
            ref={successRef}
            role="status"
            aria-live="polite"
            className="success"
            data-testid="success-message"
          >
            Message sent successfully — thank you! I'll get back to you soon.
          </div>
        )}

        {status === 'error' && (
          <div role="alert" className="error" data-testid="send-error">There was an error sending your message. Please try again later.</div>
        )}

      </form>

      <aside className="contact-hint" aria-hidden="false">
        <h3>Tip</h3>
        <p>All fields are required. Use keyboard navigation (Tab) — the form is fully accessible.</p>
      </aside>
    </section>
  )
}
