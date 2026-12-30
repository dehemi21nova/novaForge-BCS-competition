import React, { useEffect, useRef, useState } from 'react';
import { DEMO_DURATION_MS, getRemainingMinutes } from '../data/demoJourney.js';
import '../styles/LiveJourneyPage.css';
import LiveJourneyMap from './LiveJourneyMap.tsx';

export default function LiveJourneyPage({ route, onBack }) {
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const elapsed = useRef(0);
  useEffect(() => {
    if (!running) return;
    const start = performance.now() - elapsed.current;
    const tick = () => {
      elapsed.current = Math.min(performance.now() - start, DEMO_DURATION_MS);
      setProgress(elapsed.current / DEMO_DURATION_MS);
      if (elapsed.current >= DEMO_DURATION_MS) setRunning(false);
    };
    const timer = window.setInterval(tick, 250);
    return () => window.clearInterval(timer);
  }, [running]);
  const remaining = getRemainingMinutes(route.time, progress);
  const complete = progress >= 1;
  const toggleJourney = () => {
    if (complete) {
      elapsed.current = 0;
      setProgress(0);
    }
    setRunning(complete || !running);
  };
  return (
    <main className="live-page">
      <header className="live-header">
        <button className="live-back" onClick={onBack} aria-label="Back to route discovery">‹ Back</button>
        <div className="live-title">
          <span>Demo Journey · {route.label}</span>
          <h1>{remaining} <small>MIN</small></h1>
          <em>{complete ? 'Arrived' : 'remaining'}</em>
        </div>
        <button className="live-settings" onClick={toggleJourney}>{complete ? 'Replay' : running ? 'Pause' : 'Resume'}</button>
      </header>
      <LiveJourneyMap progress={progress} route={route} remainingMinutes={remaining} running={running} />
      <section className="live-journey-details" aria-label="Simulated journey details">
        <div className="live-status-card"><span>Transport mode</span><strong>{route.vehicle}</strong></div>
        <div className="live-status-card"><span>Sample ETA</span><strong>{route.arrival}</strong></div>
        <div className="live-status-card"><label htmlFor="journey-progress">Progress · {Math.round(progress * 100)}%</label><progress id="journey-progress" value={progress} max="1" /></div>
      </section>
      <p className="live-bottom-note">90-second journey simulation · No live GPS, traffic or transit data.</p>
    </main>
  );
}
