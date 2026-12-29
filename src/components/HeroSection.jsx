import React from 'react';
import SearchBar from './SearchBar.jsx';
import '../styles/HeroSection.css';

const HeroSection = ({
  mousePosition,
  searchQuery,
  onSearchChange,
  suggestions,
  onSelectSuggestion,
  isVoiceActive,
  onVoiceToggle,
  onExplore,
}) => {
  const px = mousePosition.x; // -1 to 1
  const py = mousePosition.y; // -1 to 1

  return (
    <section className="hero" aria-label="Hero — Where next?">
      <video
        className="hero-video"
        src="/videos/futuristic-city.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <div className="hero-overlay" />

      <div
        className="hero-content"
        style={{
          transform: `translate(${px * -6}px, ${py * -4}px)`,
          transition: 'transform 0.15s ease-out',
        }}
      >
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          <span>Smart Mobility · 2026</span>
        </div>

        <h1 className="hero-heading">
          Where <span className="heading-accent">next?</span>
        </h1>

        <div className="hero-search-wrap">
          <SearchBar
            value={searchQuery}
            onChange={onSearchChange}
            suggestions={suggestions}
            onSelectSuggestion={onSelectSuggestion}
            isVoiceActive={isVoiceActive}
            onVoiceToggle={onVoiceToggle}
            onExplore={onExplore}
          />
        </div>

        <p className="hero-subtitle">
          Every journey connected.
        </p>

        <div className="hero-tagline">
          <span>MOVE</span>
          <span>BEYOND</span>
          <span>TOMORROW</span>
        </div>
      </div>

      <div className="hero-bottom-fade" />
    </section>
  );
};

export default HeroSection;
