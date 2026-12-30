import React, { useState } from 'react';
import { DEMO_ROUTES, DEMO_ROUTE_COORDINATES } from '../data/demoJourney.js';
import { CircleMarker, MapContainer, Marker, Polyline, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import '../styles/KduJourneyPage.css';

const ROUTE_COORDINATES = DEMO_ROUTE_COORDINATES;

const markerIcon = (className, content) => L.divIcon({
  className: `kdu-map-marker ${className}`,
  html: `<span>${content}</span>`,
  iconSize: [34, 34],
  iconAnchor: [17, 17],
});

const RouteMap = () => {
  const [tileError, setTileError] = useState(false);
  return (
  <section className="route-map-panel" aria-label="Route map from Colombo to KDU Ratmalana">
    <MapContainer
      bounds={ROUTE_COORDINATES}
      boundsOptions={{ padding: [24, 24] }}
      zoomControl={false}
      dragging={false}
      scrollWheelZoom={false}
      doubleClickZoom={false}
      touchZoom={false}
      className="kdu-leaflet-map"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        eventHandlers={{ tileerror: () => setTileError(true) }}
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Polyline positions={ROUTE_COORDINATES} pathOptions={{ color: '#38bdf8', opacity: 0.2, weight: 12 }} />
      <Polyline positions={ROUTE_COORDINATES} pathOptions={{ color: '#9deaff', opacity: 1, weight: 4, className: 'kdu-route-glow' }} />
      <CircleMarker center={ROUTE_COORDINATES[0]} radius={5} pathOptions={{ color: '#d5faff', fillColor: '#38bdf8', fillOpacity: 1, weight: 2 }} />
      <Marker position={ROUTE_COORDINATES[0]} icon={markerIcon('kdu-origin-marker', '▰')} />
      <Marker position={ROUTE_COORDINATES[2]} icon={markerIcon('kdu-stop-marker', '•')} />
      <Marker position={ROUTE_COORDINATES[ROUTE_COORDINATES.length - 1]} icon={markerIcon('kdu-destination-marker', 'K')} />
    </MapContainer>
    {tileError && <p className="map-tile-note" role="status">Map tiles unavailable. Demo route still shown.</p>}
  </section>
  );
};

const KduJourneyPage = ({ onBack, onSelectRoute }) => (
  <main className="kdu-page">
    <header className="kdu-route-header">
      <button className="kdu-back" onClick={onBack} aria-label="Back to home">←</button>
      <div className="kdu-route-title">
        <span>Route Discovery</span>
        <h1>Colombo <b>→</b> KDU Ratmalana</h1>
      </div>
      <button className="kdu-change" onClick={onBack}>Change</button>
    </header>

    <RouteMap />

    <p className="kdu-demo-note">Competition demo · Illustrative routes, times and fares. Not real navigation.</p>
    <section className="kdu-route-options" aria-label="Available routes">
      {DEMO_ROUTES.map((route) => (
        <button className={`kdu-route-card ${route.accent}`} key={route.id} onClick={() => onSelectRoute(route)}>
          <span className="kdu-route-card-image" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/${route.image})` }} aria-hidden="true" />
          <span className="kdu-route-card-overlay" aria-hidden="true" />
          <div className="kdu-route-card-top">
            <span className="kdu-route-label">{route.label}</span>
            <span className="kdu-route-arrow">›</span>
          </div>
          <div className="kdu-route-card-main">
            <strong>{route.time}<small> MIN</small></strong>
            <span>Arrive {route.arrival}</span>
          </div>
          <div className="kdu-route-card-bottom">
            <b>LKR {route.price}</b>
            <span className="kdu-route-detail">{route.detail}</span>
          </div>
        </button>
      ))}
    </section>

  </main>
);

export default KduJourneyPage;
