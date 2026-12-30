import React from 'react';
import '../styles/QuickDestinations.css';

const DESTINATIONS = [
  {
    id: 'home',
    name: 'Home',
    subtitle: 'Your residence',
    gradient: 'linear-gradient(145deg, #1a0a35 0%, #2d1060 40%, #1e3a5f 100%)',
    accent: '#8b5cf6',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 12L12 3L21 12V21H15V15H9V21H3V12Z"
          fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"
        />
      </svg>
    ),
    distance: '2.4 km',
  },
  {
    id: 'kdu',
    name: 'KDU Ratmalana',
    subtitle: 'University campus',
    gradient: 'linear-gradient(145deg, #003366 0%, #004d99 40%, #006699 100%)',
    accent: '#00d4ff',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2L2 7V10H22V7L12 2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="4" y="10" width="4" height="10" stroke="currentColor" strokeWidth="1.8" />
        <rect x="10" y="10" width="4" height="10" stroke="currentColor" strokeWidth="1.8" />
        <rect x="16" y="10" width="4" height="10" stroke="currentColor" strokeWidth="1.8" />
        <line x1="2" y1="20" x2="22" y2="20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    distance: '8.1 km',
    featured: true,
    image: `${import.meta.env.BASE_URL}images/kdu.jpeg`,
  },
  {
    id: 'cityhub',
    name: 'City Hub',
    subtitle: 'Central transit',
    gradient: 'linear-gradient(145deg, #0d0d2b 0%, #1a1050 40%, #2d1f6e 100%)',
    accent: '#f59e0b',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="7" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M16 7V5C16 3.9 15.1 3 14 3H10C8.9 3 8 3.9 8 5V7"
          stroke="currentColor" strokeWidth="1.8"
        />
        <line x1="12" y1="12" x2="12" y2="17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="9" y1="14.5" x2="15" y2="14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    distance: '14.7 km',
  },
  {
    id: 'colombo-fort',
    name: 'Colombo Fort',
    subtitle: 'Downtown station',
    gradient: 'linear-gradient(145deg, #071a2d 0%, #0d365a 35%, #16265d 100%)',
    accent: '#00d4ff',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 18L12 4L19 18H5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9 12H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    distance: '21.2 km',
  },
];

const QuickDestinations = ({ selectedDestination, onSelect }) => (
  <section className="quick-dest" aria-labelledby="quick-dest-heading">
    <div className="quick-dest-header">
      <h2 id="quick-dest-heading" className="section-title">
        Quick Destinations
      </h2>
      <span className="quick-dest-chip">Demo routes</span>
    </div>

    <div className="dest-grid">
      {DESTINATIONS.map((dest) => {
        const isSelected = selectedDestination === dest.id;
        return (
          <button
            key={dest.id}
            className={`dest-card ${isSelected ? 'selected' : ''} ${dest.featured ? 'featured' : ''}`}
            style={{
              '--card-gradient': dest.gradient,
              '--card-accent': dest.accent,
            }}
            onClick={() => onSelect(dest)}
            aria-label={`Navigate to ${dest.name}`}
            aria-pressed={isSelected}
          >
            <span className="dest-card-topline" aria-hidden="true">
              <span>{dest.distance}</span>
              <span className="dest-card-status">Demo</span>
            </span>

            <span className="dest-card-bg" aria-hidden="true" />
            {dest.image && (
              <span
                className="dest-card-image"
                style={{ backgroundImage: `url(${dest.image})` }}
                aria-hidden="true"
              />
            )}
            <span className="dest-card-orb" aria-hidden="true" />
            {dest.id !== 'kdu' && (
              <span className="dest-icon" style={{ color: dest.accent }}>
                {dest.icon}
              </span>
            )}
            <span className="dest-info">
              <span className="dest-name">{dest.name}</span>
              <span className="dest-subtitle">{dest.subtitle}</span>
            </span>
            {isSelected && (
              <span className="dest-selected-ring" aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  </section>
);

export default QuickDestinations;
