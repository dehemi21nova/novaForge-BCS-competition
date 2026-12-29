import React from 'react';
import '../styles/MobileBottomNav.css';

const NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 12L12 3L21 12V21H15V15H9V21H3V12Z"
          fill={active ? 'currentColor' : 'none'}
          stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'routes',
    label: 'Routes',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="6" cy="19" r="2" stroke="currentColor" strokeWidth="1.8" fill={active ? 'currentColor' : 'none'} />
        <circle cx="18" cy="5" r="2" stroke="currentColor" strokeWidth="1.8" fill={active ? 'currentColor' : 'none'} />
        <path d="M6 17C6 12 12 12 12 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M12 7C12 5.9 12.9 5 14 5H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'smart',
    label: 'Smart',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <polygon
          points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
          fill={active ? 'currentColor' : 'none'}
          stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"
        />
      </svg>
    ),
    isCenter: true,
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" fill={active ? 'currentColor' : 'none'} />
        <path d="M4 20C4 16.69 7.58 14 12 14C16.42 14 20 16.69 20 20"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const MobileBottomNav = ({ activeItem, onItemClick }) => (
  <nav
    className="mobile-bottom-nav"
    aria-label="Mobile bottom navigation"
    role="navigation"
  >
    <div className="bottom-nav-inner">
      {NAV_ITEMS.map(({ id, label, icon, isCenter }) => {
        const isActive = activeItem === id;
        return (
          <button
            key={id}
            className={`bottom-nav-item ${isActive ? 'active' : ''} ${isCenter ? 'center' : ''}`}
            onClick={() => onItemClick(id)}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="bottom-nav-icon">
              {isCenter && <span className="center-glow" aria-hidden="true" />}
              {icon(isActive)}
            </span>
            <span className="bottom-nav-label">{label}</span>
            {isActive && <span className="bottom-nav-active-dot" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  </nav>
);

export default MobileBottomNav;
