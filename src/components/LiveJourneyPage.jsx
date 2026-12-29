import React from 'react';
import '../styles/LiveJourneyPage.css';
import LiveJourneyMap from './LiveJourneyMap.tsx';

const LiveJourneyPage = ({ onBack }) => (
  <main className="live-page">
    <header className="live-header">
      <button className="live-back" onClick={onBack} aria-label="Back to route discovery">
        <span aria-hidden="true">‹</span>
        <span>Back</span>
      </button>
      <div className="live-title">
        <span>Live Journey</span>
        <strong>18 <small>MIN</small></strong>
        <em>remaining</em>
      </div>
      <button className="live-settings" aria-label="Journey settings">⚙</button>
    </header>

    <LiveJourneyMap />

    <div className="live-status-card live-arrival-card" aria-label="Shuttle arrival details">
      <div className="live-mode-tabs"><span className="active">▱ Pod</span><span>▤ Rail</span></div>
      <strong>01:42</strong>
      <span>Shuttle arriving</span>
      <b>➤</b>
    </div>

    <section className="live-status-card live-weather-card">
      <span className="live-weather-icon">☁️</span>
      <span>Low Crowd</span>
      <strong>24°C</strong>
    </section>

    <div className="live-bottom-note">Route confidence 96% · Updated just now</div>
  </main>
);

export default LiveJourneyPage;