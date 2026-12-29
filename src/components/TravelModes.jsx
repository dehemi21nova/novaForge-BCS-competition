import React from 'react';
import '../styles/TravelModes.css';

const MODES = [
  {
    id: 'fastest',
    label: 'Fastest',
    color: '#00d4ff',
    glow: 'rgba(0,212,255,0.4)',
    bg: 'rgba(0,212,255,0.08)',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 2L4.09 12.11A2 2 0 005.5 15.5H11V22l8.91-10.11A2 2 0 0018.5 8.5H13V2Z"
          stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'greenest',
    label: 'Greenest',
    color: '#00ff88',
    glow: 'rgba(0,255,136,0.4)',
    bg: 'rgba(0,255,136,0.08)',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M17 8C8 10 5.9 16.17 3.82 19.82a.25.25 0 00.35.35C8.68 17.52 12.5 14 17 8Z"
          stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"
        />
        <path d="M8 20C8 16 10 13 17 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'accessible',
    label: 'Accessible',
    color: '#60a5fa',
    glow: 'rgba(96,165,250,0.4)',
    bg: 'rgba(96,165,250,0.08)',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="4" r="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M19 13H16L14 9H10L8 13H5"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
        />
        <path d="M8 13L7 17C6.5 18.5 7.5 20 9 20H15C16.5 20 17.5 18.5 17 17L16 13"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'smart',
    label: 'Smart Pick',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.4)',
    bg: 'rgba(245,158,11,0.08)',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const TravelModes = ({ selectedMode, onSelect }) => (
  <section className="travel-modes" aria-labelledby="travel-modes-heading">
    <h2 id="travel-modes-heading" className="section-title">
      Travel Mode
    </h2>

    <div className="modes-grid" role="radiogroup" aria-label="Select travel mode">
      {MODES.map((mode) => {
        const isActive = selectedMode === mode.id;
        return (
          <button
            key={mode.id}
            className={`mode-btn ${isActive ? 'active' : ''}`}
            style={{
              '--mode-color': mode.color,
              '--mode-glow':  mode.glow,
              '--mode-bg':    mode.bg,
            }}
            onClick={() => onSelect(mode.id)}
            role="radio"
            aria-checked={isActive}
            aria-label={`${mode.label} travel mode`}
          >
            {/* Active ring */}
            {isActive && <span className="mode-active-ring" aria-hidden="true" />}

            {/* Icon circle */}
            <span className="mode-icon-wrap">
              {mode.icon}
            </span>

            {/* Label */}
            <span className="mode-label">{mode.label}</span>
          </button>
        );
      })}
    </div>
  </section>
);

export default TravelModes;
