import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <Logo />
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/#specials">Menu</Link></li>
            <li><Link to="/booking">Reservations</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          {/* Sample contact details */}
          <address>
            Chicago, Illinois<br />
            <a href="tel:+13125550142">(312) 555-0142</a><br />
            <a href="mailto:hello@littlelemon.example">hello@littlelemon.example</a>
          </address>
        </div>
      </div>
    </footer>
  );
}
