import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-mark">N</div>
              <span>Nexus</span>
            </div>
            <p>Building exceptional digital experiences for forward-thinking companies.</p>
            <div className="footer-socials">
              {['X', 'in', 'gh'].map(s => (
                <a key={s} href="#" className="social-pill" aria-label={s}>{s}</a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#">Web Design</a></li>
              <li><a href="#">Development</a></li>
              <li><a href="#">Branding</a></li>
              <li><a href="#">Consulting</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:hello@nexus.co">hello@nexus.co</a></li>
              <li><a href="tel:+15551234567">+1 555 123 4567</a></li>
              <li><span>San Francisco, CA</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Nexus Studio. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
