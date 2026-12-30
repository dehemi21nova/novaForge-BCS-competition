import React, { useEffect, useRef, useState } from 'react';
import SearchBar from './SearchBar.jsx';
import '../styles/HeroSection.css';

const motionQuery = '(prefers-reduced-motion: reduce)';

export default function HeroSection({ searchQuery, onSearchChange, suggestions, onSelectSuggestion, onExplore }) {
  const contentRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia(motionQuery).matches);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const preference = window.matchMedia(motionQuery);
    const handleChange = (event) => setReducedMotion(event.matches);
    preference.addEventListener('change', handleChange);
    return () => preference.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    let frame = 0;
    let x = 0;
    let y = 0;
    const onMove = (event) => {
      if (reducedMotion || !desktop.matches) return;
      x = (event.clientX / window.innerWidth - 0.5) * -12;
      y = (event.clientY / window.innerHeight - 0.5) * -8;
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        contentRef.current?.style.setProperty('--hero-x', `${x}px`);
        contentRef.current?.style.setProperty('--hero-y', `${y}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
      contentRef.current?.style.removeProperty('--hero-x');
      contentRef.current?.style.removeProperty('--hero-y');
    };
  }, [reducedMotion]);

  const toggleVideo = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try { await video.play(); setVideoPaused(false); } catch { setVideoPaused(true); }
    } else { video.pause(); setVideoPaused(true); }
  };

  return (
    <section className="hero" aria-label="Hero — Where next?">
      {!reducedMotion && !videoFailed && (
        <video ref={videoRef} className="hero-video" src={`${import.meta.env.BASE_URL}videos/futuristic-city.mp4`}
          autoPlay muted loop playsInline preload="metadata" aria-hidden="true"
          onError={() => setVideoFailed(true)} onPause={() => setVideoPaused(true)} onPlay={() => setVideoPaused(false)} />
      )}
      <div className="hero-overlay" />
      {!reducedMotion && !videoFailed && (
        <button className="hero-video-toggle" type="button" onClick={toggleVideo}>
          {videoPaused ? 'Play background' : 'Pause background'}
        </button>
      )}
      <div className="hero-content" ref={contentRef}>
        <div className="hero-badge"><span className="hero-badge-dot" /><span>Smart Mobility · Competition demo</span></div>
        <h1 className="hero-heading">Where <span className="heading-accent">next?</span></h1>
        <div className="hero-search-wrap">
          <SearchBar value={searchQuery} onChange={onSearchChange} suggestions={suggestions} onSelectSuggestion={onSelectSuggestion} onExplore={onExplore} />
        </div>
        <p className="hero-subtitle">Every journey connected.</p>
      </div>
      <div className="hero-bottom-fade" />
    </section>
  );
}
