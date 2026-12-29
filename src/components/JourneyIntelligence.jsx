import React, { useEffect, useState } from 'react';
import '../styles/JourneyIntelligence.css';

const MODE_DATA = {
  fastest:    { time: '12 min', eta: '1:34 PM', confidence: 94, co2: '0.8 kg',  route: 'Expressway A1 → Harbor Link', color: '#00d4ff' },
  greenest:   { time: '18 min', eta: '1:40 PM', confidence: 88, co2: '0.2 kg',  route: 'Coastal Greenway → Park Ave', color: '#00ff88' },
  accessible: { time: '15 min', eta: '1:37 PM', confidence: 91, co2: '0.5 kg',  route: 'Level Access Route B2',       color: '#60a5fa' },
  smart:      { time: '14 min', eta: '1:36 PM', confidence: 97, co2: '0.4 kg',  route: 'AI-Optimised Corridor X9',    color: '#f59e0b' },
};

const MetricCard = ({ icon, label, value, unit, color, delay }) => (
  <div className="metric-card" style={{ '--delay': delay, '--accent': color }}>
    <span className="metric-icon" aria-hidden="true">{icon}</span>
    <span className="metric-label">{label}</span>
    <span className="metric-value" style={{ color }}>
      {value}<span className="metric-unit">{unit}</span>
    </span>
  </div>
);

const RouteVisualization = ({ color }) => (
  <div className="route-vis" aria-hidden="true">
    {/* Origin node */}
    <div className="route-node origin">
      <div className="route-node-dot" style={{ background: '#00ff88' }} />
    </div>
    {/* Animated path */}
    <div className="route-path">
      <svg width="100%" height="4" viewBox="0 0 200 4" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pathGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#00ff88" />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
        </defs>
        <line x1="0" y1="2" x2="200" y2="2"
          stroke="rgba(255,255,255,0.1)" strokeWidth="4"
        />
        <line x1="0" y1="2" x2="200" y2="2"
          stroke="url(#pathGrad)" strokeWidth="4"
          strokeDasharray="200" className="route-line-animated"
        />
      </svg>
      {/* Pulse dot moving along route */}
      <div className="route-pulse" style={{ background: color }} />
    </div>
    {/* Destination node */}
    <div className="route-node dest">
      <div className="route-node-dot" style={{ background: color }} />
    </div>
  </div>
);

const JourneyIntelligence = ({ destination, mode, explored }) => {
  const data = MODE_DATA[mode] || MODE_DATA.fastest;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      className={`journey-intel glass ${visible ? 'visible' : ''}`}
      aria-labelledby="journey-intel-heading"
    >
      {/* Header */}
      <div className="intel-header">
        <div className="intel-title-group">
          <div className="intel-live-dot" aria-hidden="true" />
          <h2 id="journey-intel-heading" className="intel-title">
            Journey Intelligence
          </h2>
        </div>
        <span className="intel-badge" style={{ color: data.color, borderColor: `${data.color}40` }}>
          {mode.charAt(0).toUpperCase() + mode.slice(1)}
        </span>
      </div>

      {/* Destination display */}
      <div className="intel-dest">
        <span className="intel-dest-label">To</span>
        <span className="intel-dest-value">
          {destination || 'Select a destination'}
        </span>
      </div>

      {/* Route visualization */}
      <RouteVisualization color={data.color} />
      <p className="intel-route-name">{data.route}</p>

      {/* Metrics */}
      <div className="metrics-grid">
        <MetricCard
          icon="⏱"
          label="Travel Time"
          value={data.time}
          unit=""
          color={data.color}
          delay="0.1s"
        />
        <MetricCard
          icon="🌿"
          label="CO₂ Saved"
          value={data.co2}
          unit=""
          color="#00ff88"
          delay="0.2s"
        />
        <MetricCard
          icon="📡"
          label="Confidence"
          value={data.confidence}
          unit="%"
          color={data.color}
          delay="0.3s"
        />
      </div>

      {/* Confidence bar */}
      <div className="intel-confidence">
        <div className="intel-confidence-header">
          <span>Route Confidence</span>
          <span style={{ color: data.color }}>{data.confidence}%</span>
        </div>
        <div className="intel-bar-track">
          <div
            className="intel-bar-fill"
            style={{ width: `${data.confidence}%`, background: data.color }}
          />
        </div>
      </div>

      {/* ETA */}
      <div className="intel-eta">
        <span className="intel-eta-label">Estimated Arrival</span>
        <span className="intel-eta-value" style={{ color: data.color }}>{data.eta}</span>
      </div>

      {/* Live mobility status */}
      <div className="intel-live-status">
        <span className="status-dot" aria-hidden="true" />
        <span>Live mobility feed connected · Updated just now</span>
      </div>
    </section>
  );
};

export default JourneyIntelligence;
