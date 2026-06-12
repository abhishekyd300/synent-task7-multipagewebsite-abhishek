import { Link } from 'react-router-dom';
import './About.css';

const timeline = [
  { year: '2016', title: 'Founded in SF', desc: 'Three designers and a developer rented a loft and started turning down bad briefs.' },
  { year: '2018', title: 'First 50 clients', desc: 'Word-of-mouth grew fast. We hired our first dedicated engineering team.' },
  { year: '2020', title: 'Went fully remote', desc: 'Distributed by design—now with talent across 12 time zones.' },
  { year: '2023', title: '200+ projects shipped', desc: 'Crossed a milestone we\'re proud of without losing the boutique feel.' },
];

const team = [
  { name: 'Aria Okafor', role: 'CEO & Creative Director', initials: 'AO', color: '#5B4FE9' },
  { name: 'James Tran', role: 'Head of Engineering', initials: 'JT', color: '#0EA5E9' },
  { name: 'Leila Horowitz', role: 'Lead Designer', initials: 'LH', color: '#F59E0B' },
  { name: 'Dev Sharma', role: 'Strategy Lead', initials: 'DS', color: '#22C55E' },
];

const values = [
  { icon: '◎', title: 'Honest craft', desc: 'We never ship work we wouldn\'t put our names on.' },
  { icon: '◈', title: 'Client parity', desc: 'Every client gets the same thoughtful attention, regardless of budget.' },
  { icon: '⬡', title: 'Curiosity first', desc: 'We ask more questions than we answer—at least at the start.' },
  { icon: '◉', title: 'Long-term thinking', desc: 'We build for the version of your business three years from now.' },
];

export default function About() {
  return (
    <main className="about">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="section-eyebrow">About Nexus</span>
            <h1 className="page-hero-title">We're the team<br />behind the work</h1>
            <p className="page-hero-desc">
              Nexus is a small studio with a big range. We combine strategic thinking with hands-on craft to help ambitious brands grow online.
            </p>
          </div>
        </div>
        <div className="about-hero-bg" />
      </section>

      {/* Mission */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-text">
              <span className="section-eyebrow">Our mission</span>
              <h2 className="section-title">Raise the quality bar for what's possible on the web</h2>
              <p>Too much of the internet looks like it came from the same template. We think companies deserve better—visual identities that are genuinely theirs, products built with real care for the people using them.</p>
              <p>We're a team of people who get unreasonably excited about kerning, CSS performance, and conversion rate optimization. That obsession is our edge.</p>
              <Link to="/contact" className="btn-primary" style={{ marginTop: '24px' }}>Work with us →</Link>
            </div>
            <div className="mission-visual">
              <div className="mission-card">
                <div className="mission-stat">
                  <span className="big-number">8</span>
                  <span className="big-unit">yrs</span>
                </div>
                <p>Refining our craft so you don't have to wonder what you're getting.</p>
              </div>
              <div className="mission-card mission-card-accent">
                <p className="mission-quote">"Good design is honest. It does not make a product more innovative, powerful, or valuable than it really is."</p>
                <span className="mission-attr">— Dieter Rams</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section">
        <div className="container">
          <span className="section-eyebrow">How we operate</span>
          <h2 className="section-title">Values we actually live by</h2>
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section">
        <div className="container">
          <span className="section-eyebrow">Our story</span>
          <h2 className="section-title">How we got here</h2>
          <div className="timeline">
            {timeline.map((item, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-connector">
                  <div className="timeline-dot" />
                  {i < timeline.length - 1 && <div className="timeline-line" />}
                </div>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="container">
          <span className="section-eyebrow">The people</span>
          <h2 className="section-title">Who you'll work with</h2>
          <div className="team-grid">
            {team.map((m, i) => (
              <div key={i} className="team-card">
                <div className="team-avatar" style={{ background: m.color }}>{m.initials}</div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
