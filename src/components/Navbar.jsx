import React, { useRef, useState } from 'react';
import '../styles/Navbar.css';

/* Saturn ring SVG logo icon */
const LogoIcon = () => (
  <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="logoGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#00d4ff" />
        <stop offset="100%" stopColor="#0044cc" />
      </radialGradient>
      <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.2" />
        <stop offset="40%" stopColor="#00d4ff" stopOpacity="1" />
        <stop offset="60%" stopColor="#8b5cf6" stopOpacity="1" />
        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
      </linearGradient>
    </defs>
    {/* Planet body */}
    <circle cx="17" cy="17" r="8" fill="url(#logoGrad)" />
    {/* Ring ellipse */}
    <ellipse cx="17" cy="17" rx="16" ry="5.5"
      fill="none" stroke="url(#ringGrad)" strokeWidth="2.2"
      className="logo-ring"
    />
    {/* Planet shine */}
    <circle cx="14" cy="13" r="2.5" fill="white" fillOpacity="0.25" />
  </svg>
);

const NAV_LINKS = [
  { id: 'home',         label: 'Home' },
  { id: 'routes',       label: 'Routes' },
  { id: 'intelligence', label: 'Intelligence' },
  { id: 'profile',      label: 'Profile' },
];

const Navbar = ({ activeNavItem, onNavItemClick, onLaunch }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  const handleNavClick = (id) => {
    onNavItemClick(id);
    setMenuOpen(false);
  };

  return (
    <header className="navbar" role="banner" onKeyDown={(event) => { if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus(); } }}>
      <div className="navbar-inner">

        {/* ── Brand ─────────────────────────── */}
        <div className="navbar-brand">
          <LogoIcon />
          <span className="navbar-brand-name">novaForge</span>
          <div className="navbar-live" aria-label="Competition prototype">
            <span className="live-dot" aria-hidden="true" />
            <span className="live-text">Demo mode</span>
          </div>
        </div>

        {/* ── Desktop Nav ───────────────────── */}
        <nav className="navbar-desktop" aria-label="Main navigation">
          <ul>
            {NAV_LINKS.map(({ id, label }) => (
              <li key={id}>
                <button
                  className={`nav-link ${activeNavItem === id ? 'active' : ''}`}
                  onClick={() => handleNavClick(id)}
                  aria-current={activeNavItem === id ? 'page' : undefined}
                >
                  {label}
                  {activeNavItem === id && <span className="nav-link-indicator" aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Right actions ─────────────────── */}
        <div className="navbar-actions">
          <button className="navbar-cta" type="button" onClick={onLaunch} aria-label="Launch novaForge">
            Launch
          </button>

          {/* Mobile hamburger */}
          <button
            ref={menuButton}
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "nova-mobile-menu" : undefined}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* ── Mobile Dropdown ───────────────── */}
      {menuOpen && <nav id="nova-mobile-menu" className="navbar-mobile-menu open" aria-label="Mobile navigation">
        <ul>
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <button
                className={`mobile-nav-link ${activeNavItem === id ? 'active' : ''}`}
                onClick={() => handleNavClick(id)}
                aria-current={activeNavItem === id ? 'page' : undefined}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>}
    </header>
  );
};

export default Navbar;
