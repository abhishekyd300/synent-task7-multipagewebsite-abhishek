import { useState } from 'react';
import './Contact.css';

const faqs = [
  { q: 'How long does a typical project take?', a: 'Brand identity projects take 3–4 weeks. Website design and development together typically run 8–12 weeks, depending on scope.' },
  { q: 'Do you work with early-stage startups?', a: 'Yes—we love working with founders early. We have project structures built for pre-revenue companies that don\'t compromise on quality.' },
  { q: 'What do you need from us to get started?', a: 'A brief call and a written brief. The more context you can share about your business, audience, and goals, the better the output.' },
  { q: 'Do you offer retainer engagements?', a: 'Absolutely. Many of our best relationships are monthly retainers where we act as an embedded team for design and development.' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="section-eyebrow">Get in touch</span>
            <h1 className="page-hero-title">Let's talk about your project</h1>
            <p className="page-hero-desc">
              Fill out the form and we'll get back to you within one business day. Or just send an email to <a href="mailto:hello@nexus.co" style={{ color: 'var(--accent)' }}>hello@nexus.co</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <div className="contact-form-wrap">
              {submitted ? (
                <div className="success-state">
                  <div className="success-icon">✓</div>
                  <h2>Message received!</h2>
                  <p>Thanks for reaching out. Someone from our team will follow up within one business day.</p>
                  <button className="btn-outline" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', company: '', service: '', message: '' }); }}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="contact-form" noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full name *</label>
                      <input id="name" name="name" type="text" placeholder="Alex Johnson" value={form.name} onChange={handle} required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Work email *</label>
                      <input id="email" name="email" type="email" placeholder="alex@company.com" value={form.email} onChange={handle} required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="company">Company</label>
                      <input id="company" name="company" type="text" placeholder="Acme Corp" value={form.company} onChange={handle} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="service">Service of interest</label>
                      <select id="service" name="service" value={form.service} onChange={handle}>
                        <option value="">Select a service…</option>
                        <option>Brand Identity</option>
                        <option>Web Design</option>
                        <option>Web Development</option>
                        <option>Product Design</option>
                        <option>SEO & Growth</option>
                        <option>Retainer Support</option>
                        <option>Something else</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Tell us about your project *</label>
                    <textarea id="message" name="message" rows={5} placeholder="What are you building? What's the timeline? What's the budget range?" value={form.message} onChange={handle} required />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Send Message →
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="contact-sidebar">
              <div className="contact-info-card">
                <h3>Other ways to reach us</h3>
                <div className="contact-method">
                  <div className="method-icon">✉</div>
                  <div>
                    <div className="method-label">Email</div>
                    <a href="mailto:hello@nexus.co">hello@nexus.co</a>
                  </div>
                </div>
                <div className="contact-method">
                  <div className="method-icon">☎</div>
                  <div>
                    <div className="method-label">Phone</div>
                    <a href="tel:+15551234567">+1 555 123 4567</a>
                  </div>
                </div>
                <div className="contact-method">
                  <div className="method-icon">◎</div>
                  <div>
                    <div className="method-label">Office</div>
                    <span>548 Market St, San Francisco, CA 94104</span>
                  </div>
                </div>
                <div className="contact-method">
                  <div className="method-icon">⏱</div>
                  <div>
                    <div className="method-label">Response time</div>
                    <span>Within one business day</span>
                  </div>
                </div>
              </div>

              <div className="contact-availability">
                <div className="avail-dot" />
                <span>Currently accepting new projects</span>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="faq-section">
            <h2 className="section-title">Frequently asked questions</h2>
            <div className="faq-list">
              {faqs.map((item, i) => (
                <div key={i} className={`faq-item${openFaq === i ? ' open' : ''}`}>
                  <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span>{item.q}</span>
                    <span className="faq-arrow">{openFaq === i ? '−' : '+'}</span>
                  </button>
                  {openFaq === i && <p className="faq-a">{item.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
