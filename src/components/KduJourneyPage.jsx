import React from 'react';
import { CircleMarker, MapContainer, Marker, Polyline, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import '../styles/KduJourneyPage.css';

const ROUTES = [
  { label: 'SMART PICK', time: '38', arrival: '09:18', price: '850', accent: 'cyan', detail: '99% On-time', vehicle: 'pod', image: '/images/a.jpeg' },
  { label: 'FASTEST', time: '31', arrival: '09:11', price: '850', accent: 'violet', detail: '92% On-time', vehicle: 'rail', image: '/images/b.jpeg' },
  { label: 'GREENEST', time: '44', arrival: '09:24', price: '700', accent: 'green', detail: '+72% Emissions', vehicle: 'shuttle', image: '/images/c.jpeg' },
];

const ROUTE_COORDINATES = [
  [6.9271, 79.8612],
  [6.9108, 79.8737],
  [6.8878, 79.8773],
  [6.8587, 79.8763],
  [6.8321, 79.8795],
  [6.8156, 79.8816],
];

const markerIcon = (className, content) => L.divIcon({
  className: `kdu-map-marker ${className}`,
  html: `<span>${content}</span>`,
  iconSize: [34, 34],
  iconAnchor: [17, 17],
});

const RouteMap = () => (
  <section className="route-map-panel" aria-label="Route map from Colombo to KDU Ratmalana">
    <MapContainer
      center={[6.873, 79.875]}
      zoom={12}
      zoomControl={false}
      dragging={false}
      scrollWheelZoom={false}
      doubleClickZoom={false}
      touchZoom={false}
      className="kdu-leaflet-map"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Polyline positions={ROUTE_COORDINATES} pathOptions={{ color: '#38bdf8', opacity: 0.2, weight: 12 }} />
      <Polyline positions={ROUTE_COORDINATES} pathOptions={{ color: '#9deaff', opacity: 1, weight: 4, className: 'kdu-route-glow' }} />
      <CircleMarker center={ROUTE_COORDINATES[0]} radius={5} pathOptions={{ color: '#d5faff', fillColor: '#38bdf8', fillOpacity: 1, weight: 2 }} />
      <Marker position={ROUTE_COORDINATES[0]} icon={markerIcon('kdu-origin-marker', '▰')} />
      <Marker position={ROUTE_COORDINATES[2]} icon={markerIcon('kdu-stop-marker', '•')} />
      <Marker position={ROUTE_COORDINATES[ROUTE_COORDINATES.length - 1]} icon={markerIcon('kdu-destination-marker', 'K')} />
    </MapContainer>
    <span className="map-label map-label-origin">Colombo</span>
    <span className="map-label map-label-destination">KDU</span>
    <span className="map-zoom">33°</span>
  </section>
);

const KduJourneyPage = ({ onBack, onSmartPick }) => (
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

    <section className="kdu-route-options" aria-label="Available routes">
      {ROUTES.map((route) => (
        <button className={`kdu-route-card ${route.accent}`} key={route.label} onClick={route.label === 'SMART PICK' ? onSmartPick : undefined}>
          <span className="kdu-route-card-image" style={{ backgroundImage: `url(${route.image})` }} aria-hidden="true" />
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

    <nav className="kdu-shortcuts" aria-label="Journey shortcuts">
      <button><span>▣</span> Pod, Ratmalana <b>›</b></button>
      <button><span>▤</span> Rail generated routes <b>›</b></button>
      <button><span>♧</span> Shuttle destination <b>›</b></button>
    </nav>
  </main>
);

export default KduJourneyPage;
