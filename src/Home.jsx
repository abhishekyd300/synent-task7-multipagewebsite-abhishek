import { Link } from 'react-router-dom';
import './Home.css';

const stats = [
  { value: '200+', label: 'Projects Shipped' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '8+', label: 'Years Experience' },
  { value: '40+', label: 'Team Members' },
];

const features = [
  { icon: '⬡', title: 'Strategic Design', desc: 'We approach every project with intentionality—crafting digital experiences that serve real business goals.' },
  { icon: '◈', title: 'Agile Development', desc: 'Rapid iterations, clean code, and modern frameworks deliver products that scale with your ambitions.' },
  { icon: '◉', title: 'Brand Identity', desc: 'From logo to language, we build cohesive visual systems that make your brand unmistakable.' },
  { icon: '◎', title: 'Growth Consulting', desc: 'Data-informed strategy sessions to map a clear path from where you are to where you want to be.' },
  { icon: '⬟', title: 'Performance Ops', desc: 'Hosting, monitoring, and optimization keep your product fast, secure, and always-on.' },
  { icon: '◇', title: 'Ongoing Support', desc: 'A dedicated partner after launch—updates, maintenance, and feature additions on your schedule.' },
];

const testimonials = [
  { quote: 'Nexus transformed our online presence completely. Revenue from our site tripled in 6 months.', name: 'Sarah Chen', role: 'CEO, Brightform', initials: 'SC' },
  { quote: 'The team\'s attention to detail and communication was unlike any agency we\'d worked with.', name: 'Marcus Webb', role: 'Founder, Loopline', initials: 'MW' },
  { quote: 'Fast, beautiful, and built to last. Exactly what we asked for—and then some.', name: 'Priya Nair', role: 'CTO, Voltair', initials: 'PN' },
];

export default function Home() {
  return (
    <main className="home">
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-inner">
            <div className="hero-text animate-fade-up">
              <div className="hero-badge">✦ Launching something new</div>
              <h1 className="hero-title">
                Design that<br />
                <span className="hero-accent">moves</span> business
              </h1>
              <p className="hero-desc">
                Nexus is a full-service digital studio building brands, products, and platforms for companies that refuse to blend in.
              </p>
              <div className="hero-actions">
                <Link to="/services" className="btn-primary">Explore Services →</Link>
                <Link to="/about" className="btn-outline">Our Story</Link>
              </div>
            </div>
            <div className="hero-visual animate-fade-in">
              <div className="hero-card">
                <div className="card-header">
                  <div className="card-dots">
                    <span /><span /><span />
                  </div>
                  <span className="card-label">Live Dashboard</span>
                </div>
                <div className="card-chart">
                  {[40, 65, 45, 80, 60, 95, 75].map((h, i) => (
                    <div key={i} className="bar-wrap">
                      <div className="bar" style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }} />
                    </div>
                  ))}
                </div>
                <div className="card-metric">
                  <div>
                    <div className="metric-value">+124%</div>
                    <div className="metric-label">Conversion rate</div>
                  </div>
                  <div className="metric-badge">↑ This month</div>
                </div>
              </div>
              <div className="hero-pill hero-pill-1">🎨 Brand refresh live</div>
              <div className="hero-pill hero-pill-2">✓ 98 Lighthouse score</div>
            </div>
          </div>
        </div>
        <div className="hero-bg-blob" />
      </section>

      {/* Stats */}
      <section className="stats-bar">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div key={i} className="stat-item">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">What we do</span>
            <h2 className="section-title">End-to-end digital capabilities</h2>
            <p className="section-subtitle">We cover every layer of the stack—strategy, design, engineering, and growth—so you get one partner, not five vendors.</p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <span className="section-eyebrow">Client voices</span>
          <h2 className="section-title">Trusted by founders & teams</h2>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="quote-mark">"</div>
                <p className="quote-text">{t.quote}</p>
                <div className="quote-author">
                  <div className="author-avatar">{t.initials}</div>
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-inner">
            <span className="section-eyebrow" style={{ color: 'rgba(255,255,255,0.6)' }}>Ready to begin?</span>
            <h2>Let's build something great together</h2>
            <p>Tell us about your project and we'll get back to you within 24 hours.</p>
            <Link to="/contact" className="btn-primary" style={{ background: 'white', color: 'var(--accent)' }}>
              Start a Conversation →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
