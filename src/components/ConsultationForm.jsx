import { useState } from 'react'

export default function ConsultationForm({ compact = false }) {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.message.trim() && !compact) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setForm({ name: '', email: '', company: '', message: '' })
    }
  }

  if (submitted) {
    return (
      <div className="glass-card" style={{ padding: 40, textAlign: 'center' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>✓</div>
        <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: 8 }}>Thank You</h3>
        <p style={{ color: 'var(--color-text-secondary)' }}>We'll be in touch within 24 hours to discuss your project.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card" style={{ padding: compact ? 24 : 40 }}>
      <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: compact ? 16 : 24 }}>
        {compact ? 'Start a Conversation' : 'Let\'s Build Your Team'}
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? 12 : 16 }}>
        <div>
          <input
            className={`glass-input ${errors.name ? 'error' : ''}`}
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          {errors.name && <span style={{ color: 'var(--color-error)', fontSize: '0.75rem', marginTop: 4, display: 'block' }}>{errors.name}</span>}
        </div>

        <div>
          <input
            className={`glass-input ${errors.email ? 'error' : ''}`}
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          {errors.email && <span style={{ color: 'var(--color-error)', fontSize: '0.75rem', marginTop: 4, display: 'block' }}>{errors.email}</span>}
        </div>

        <input
          className="glass-input"
          placeholder="Company (optional)"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
        />

        {!compact && (
          <div>
            <textarea
              className={`glass-input ${errors.message ? 'error' : ''}`}
              placeholder="Tell us about your project..."
              rows={4}
              style={{ resize: 'vertical' }}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {errors.message && <span style={{ color: 'var(--color-error)', fontSize: '0.75rem', marginTop: 4, display: 'block' }}>{errors.message}</span>}
          </div>
        )}

        <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: compact ? 4 : 8 }}>
          {compact ? 'Send Message' : 'Submit Inquiry'}
        </button>
      </div>
    </form>
  )
}
