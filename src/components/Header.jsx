import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/#specials', label: 'Menu' },
  { to: '/#about', label: 'About' },
  { to: '/booking', label: 'Reservations' },
];

export default function Header() {
  // Controls the collapsible menu on small screens
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-row">
        <Link to="/" aria-label="Little Lemon home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          Menu <span aria-hidden="true">{open ? '✕' : '☰'}</span>
        </button>
        <nav id="primary-nav" aria-label="Main" className={open ? 'nav open' : 'nav'}>
          <ul>
            {LINKS.map(({ to, label }) => (
              <li key={label}>
                <Link to={to} onClick={() => setOpen(false)}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
