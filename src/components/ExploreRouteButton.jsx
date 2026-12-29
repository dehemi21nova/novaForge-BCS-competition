import React, { useRef } from 'react';
import '../styles/ExploreRouteButton.css';

const ExploreRouteButton = ({ onExplore, active, explored }) => {
  const btnRef = useRef(null);

  const handleClick = (e) => {
    /* Ripple effect */
    const btn = btnRef.current;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.classList.add('btn-ripple');
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top  = `${e.clientY - rect.top}px`;
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());

    onExplore();
  };

  return (
    <div className="explore-btn-wrapper">
      <button
        ref={btnRef}
        className={`explore-btn ${active ? 'active' : 'inactive'} ${explored ? 'explored' : ''}`}
        onClick={handleClick}
        disabled={!active}
        aria-label={explored ? 'Route explored — click to re-explore' : 'Explore route'}
      >
        {/* Shimmer overlay */}
        <span className="btn-shimmer" aria-hidden="true" />

        {/* Glow halo */}
        <span className="btn-glow-halo" aria-hidden="true" />

        {/* Content */}
        <span className="btn-content">
          <span className="btn-text">
            {explored ? '✓ Route Ready' : 'Explore Route'}
          </span>
          <span className="btn-arrow" aria-hidden="true">
            {explored ? '→' : '→'}
          </span>
        </span>
      </button>

      {/* Sub-label */}
      <p className="explore-hint">
        {active
          ? explored
            ? 'Route visualized · Connect to API to launch'
            : 'Press Enter or tap to explore your route'
          : 'Enter a destination to explore'}
      </p>
    </div>
  );
};

export default ExploreRouteButton;
