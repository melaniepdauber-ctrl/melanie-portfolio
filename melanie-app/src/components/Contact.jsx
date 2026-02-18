import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import './Contact.css'

export default function Contact() {
  const [ref, visible] = useReveal()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Interested in working together? Let's connect and explore possibilities.
        </p>

        <div className="contact-layout">
          <div className={`contact-info reveal ${visible ? 'visible' : ''}`}>
            <div className="contact-card neon-card">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <p>melanie.bendix@ibm.com</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">💼</span>
                <div>
                  <h4>LinkedIn</h4>
                  <p>Connect with me professionally</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">🏢</span>
                <div>
                  <h4>IBM</h4>
                  <p>Financial Services Market</p>
                </div>
              </div>
            </div>

            <div className="contact-cta neon-card">
              <p>Open to speaking engagements, advisory roles, and strategic partnerships.</p>
            </div>
          </div>

          <form
            className={`contact-form neon-card reveal ${visible ? 'visible' : ''} reveal-delay-2`}
            onSubmit={handleSubmit}
          >
            {submitted ? (
              <div className="form-success">
                <span className="success-icon">✨</span>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. I'll get back to you soon.</p>
              </div>
            ) : (
              <>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows="5"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we work together?"
                    required
                  />
                </div>
                <button type="submit" className="neon-btn" style={{ width: '100%', justifyContent: 'center' }}>
                  Send Message
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
