import { useState } from 'react'
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const { showToast } = useCart()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return
    setSubmitted(true)
    setForm({ name: '', email: '', phone: '', message: '' })
    showToast('Your message has been sent to our concierge.')
  }

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Concierge</span>
          <h1 className="section-title">Contact Us</h1>
          <p className="section-subtitle">
            Planning a wedding, milestone birthday, or bespoke corporate tasting? Our patisserie
            concierge is delighted to assist you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div>
              <span className="section-eyebrow">Visit The Atelier</span>
              <h2 className="section-title" style={{ fontSize: '2.5rem' }}>
                We Would Love To Hear From You
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <MapPin size={20} color="#B98E52" style={{ flexShrink: 0, marginTop: 4 }} />
                  <div>
                    <strong style={{ display: 'block', marginBottom: 2 }}>Flagship Atelier</strong>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>
                      18 Atelier Lane, Kala Ghoda, Mumbai, Maharashtra 400001
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <Phone size={20} color="#B98E52" style={{ flexShrink: 0, marginTop: 4 }} />
                  <div>
                    <strong style={{ display: 'block', marginBottom: 2 }}>Phone</strong>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>
                      +91 98200 54321
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <Mail size={20} color="#B98E52" style={{ flexShrink: 0, marginTop: 4 }} />
                  <div>
                    <strong style={{ display: 'block', marginBottom: 2 }}>Email</strong>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>
                      concierge@sweetcravings.in
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <Clock size={20} color="#B98E52" style={{ flexShrink: 0, marginTop: 4 }} />
                  <div>
                    <strong style={{ display: 'block', marginBottom: 2 }}>Hours</strong>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>
                      Monday – Sunday · 10:00 AM – 9:30 PM
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              <h3 style={{ fontSize: '1.85rem', color: 'var(--color-chocolate)', marginBottom: '1.5rem' }}>
                Send An Inquiry
              </h3>
              {submitted ? (
                <div style={{ padding: '2rem', background: 'var(--color-cream)', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                  <h4 style={{ fontSize: '1.6rem', color: 'var(--color-chocolate)', marginBottom: '0.5rem' }}>
                    Thank You!
                  </h4>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                    Our concierge team will respond within 24 hours.
                  </p>
                  <button className="btn btn-outline btn-sm" onClick={() => setSubmitted(false)}>
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                  <div>
                    <label className="pd-field-label">Full Name *</label>
                    <input
                      required
                      className="pd-input"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label className="pd-field-label">Email *</label>
                      <input
                        required
                        type="email"
                        className="pd-input"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="pd-field-label">Phone</label>
                      <input
                        type="tel"
                        className="pd-input"
                        placeholder="+91"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="pd-field-label">Message *</label>
                    <textarea
                      required
                      rows={5}
                      className="pd-input"
                      placeholder="Tell us about your celebration date, flavour preferences, or custom design ideas..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    <Send size={15} /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
