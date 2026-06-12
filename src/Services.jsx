import { Link } from 'react-router-dom';
import './Services.css';

const services = [
  {
    icon: '⬡',
    title: 'Brand Identity',
    price: 'From $4,800',
    desc: 'A complete visual identity system: logo, color, typography, and usage guidelines. We make sure your brand is coherent across every touchpoint.',
    items: ['Logo & mark design', 'Color system', 'Typography stack', 'Brand guidelines PDF', 'Icon library'],
  },
  {
    icon: '◈',
    title: 'Web Design',
    price: 'From $6,500',
    desc: 'High-fidelity Figma designs for your marketing site or product, built around your users and optimized for conversion.',
    items: ['User research', 'Wireframes & prototypes', 'High-fidelity mockups', 'Responsive breakpoints', 'Handoff docs'],
    featured: true,
  },
  {
    icon: '◉',
    title: 'Web Development',
    price: 'From $8,000',
    desc: 'React & Next.js builds that are fast, accessible, and easy to update—whether you want a CMS or just clean static pages.',
    items: ['React / Next.js', 'CMS integration', 'SEO + performance', 'Analytics setup', 'Deployment & CI'],
  },
  {
    icon: '◎',
    title: 'Product Design',
    price: 'From $10,000',
    desc: 'End-to-end UX/UI for SaaS apps and internal tools—from discovery to shipped screens.',
    items: ['Jobs-to-be-done research', 'Information architecture', 'Interactive prototypes', 'Design system', 'Usability testing'],
  },
  {
    icon: '⬟',
    title: 'SEO & Growth',
    price: 'From $2,200/mo',
    desc: 'Organic growth strategy with content, technical SEO, and conversion rate optimization on a monthly retainer.',
    items: ['Technical SEO audit', 'Content strategy', 'Link building', 'CRO experiments', 'Monthly reporting'],
  },
  {
    icon: '◇',
    title: 'Retainer Support',
    price: 'From $3,500/mo',
    desc: 'An embedded team for ongoing changes, new features, and maintenance—so your site never falls behind.',
    items: ['Monthly design hours', 'Dev support hours', 'Priority response', 'Quarterly strategy call', 'Dedicated Slack channel'],
  },
];

const process = [
  { label: 'Discovery', desc: 'We interview stakeholders, audit your current presence, and define the problem worth solving.' },
  { label: 'Strategy', desc: 'Based on discovery, we map a clear project plan with milestones and success metrics.' },
  { label: 'Design', desc: 'Rapid wireframes evolve into high-fidelity screens. We review at each stage.' },
  { label: 'Build', desc: 'Engineering picks up the designs and ships clean, tested, performant code.' },
  { label: 'Launch', desc: 'We handle deployment, QA, and handoff so you can go live with confidence.' },
];

export default function Services() {
  return (
    <main className="services">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="section-eyebrow">What we offer</span>
            <h1 className="page-hero-title">Services built for real-world outcomes</h1>
            <p className="page-hero-desc">
              Whether you need a one-off project or a long-term partner, we have an engagement model that fits.
            </p>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="services-grid-section">
        <div className="container">
          <div className="services-grid">
            {services.map((s, i) => (
              <div key={i} className={`service-card${s.featured ? ' service-card-featured' : ''}`}>
                {s.featured && <div className="service-popular">Most popular</div>}
                <div className="service-icon">{s.icon}</div>
                <div className="service-header">
                  <h3>{s.title}</h3>
                  <span className="service-price">{s.price}</span>
                </div>
                <p className="service-desc">{s.desc}</p>
                <ul className="service-items">
                  {s.items.map((item, j) => (
                    <li key={j}>
                      <span className="check">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={s.featured ? 'btn-primary' : 'btn-outline'}>
                  Get a quote →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="process-section">
        <div className="container">
          <div className="process-header">
            <span className="section-eyebrow">How we work</span>
            <h2 className="section-title">Our project process</h2>
            <p className="section-subtitle">A clear, repeatable approach that keeps things moving without surprises.</p>
          </div>
          <div className="process-steps">
            {process.map((step, i) => (
              <div key={i} className="process-step">
                <div className="step-num">{String(i + 1).padStart(2, '0')}</div>
                <h3>{step.label}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-inner">
            <span className="section-eyebrow" style={{ color: 'rgba(255,255,255,0.6)' }}>Start today</span>
            <h2>Not sure which service fits?</h2>
            <p>Book a free 30-minute discovery call and we'll help you figure it out.</p>
            <Link to="/contact" className="btn-primary" style={{ background: 'white', color: 'var(--accent)' }}>
              Book a Free Call →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
