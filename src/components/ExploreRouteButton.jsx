import React from 'react';
import '../styles/ExploreRouteButton.css';

const ExploreRouteButton = ({ onExplore, active, explored }) => {


  return (
    <div className="explore-btn-wrapper">
      <button
        type="button"
        className={`explore-btn ${active ? 'active' : 'inactive'} ${explored ? 'explored' : ''}`}
        onClick={onExplore}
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
            →
          </span>
        </span>
      </button>

      {/* Sub-label */}
      <p className="explore-hint">
        {active
          ? explored
            ? 'Demo route preview ready'
            : 'Press Enter or tap to explore your route'
          : 'Enter a destination to explore'}
      </p>
    </div>
  );
};

export default ExploreRouteButton;
