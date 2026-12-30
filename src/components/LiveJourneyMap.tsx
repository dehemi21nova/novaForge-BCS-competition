import React, { useEffect, useMemo, useRef, useState } from 'react';
import { DEMO_ROUTE_COORDINATES } from '../data/demoJourney.js';
import L, { LatLngExpression } from 'leaflet';
import {
  CircleMarker,
  MapContainer,
  Marker,
  Polyline,
  TileLayer,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import '../styles/LiveJourneyMap.css';

const routeCoordinates = DEMO_ROUTE_COORDINATES as [number, number][];

const startPosition = routeCoordinates[0];
const nextStopPosition = routeCoordinates[3];
const destinationPosition = routeCoordinates[routeCoordinates.length - 1];

type Position = [number, number];

type MapControlsProps = {
  vehiclePosition: Position;
  following: boolean;
  running: boolean;
  onFollowingChange: (following: boolean) => void;
};

const asPosition = (coordinate: LatLngExpression): Position => {
  const [latitude, longitude] = coordinate as [number, number];
  return [latitude, longitude];
};

const interpolatePosition = (from: Position, to: Position, progress: number): Position => [
  from[0] + (to[0] - from[0]) * progress,
  from[1] + (to[1] - from[1]) * progress,
];

const createMarkerIcon = (className: string, content: string) => L.divIcon({
  className: `novaforge-marker ${className}`,
  html: `<span>${content}</span>`,
  iconSize: [34, 34],
  iconAnchor: [17, 17],
});

const MapInteractionEvents = ({ onFollowingChange }: Pick<MapControlsProps, 'onFollowingChange'>) => {
  useMapEvents({
    dragstart: () => onFollowingChange(false),
  });
  return null;
};

const MapControls = ({ vehiclePosition, following, running, onFollowingChange }: MapControlsProps) => {
  const map = useMap();
  const vehiclePositionRef = useRef(vehiclePosition);
  const followingRef = useRef(following);

  vehiclePositionRef.current = vehiclePosition;
  followingRef.current = following;

  useEffect(() => {
    if (!running) return;
    const followTimer = window.setInterval(() => {
      if (followingRef.current) {
        map.panTo(vehiclePositionRef.current, { animate: !window.matchMedia('(prefers-reduced-motion: reduce)').matches, duration: 0.8 });
      }
    }, 1200);

    return () => window.clearInterval(followTimer);
  }, [map, running]);

  useEffect(() => {
    map.invalidateSize();
  }, [map]);

  const recenter = () => {
    onFollowingChange(true);
    map.flyTo(vehiclePositionRef.current, Math.max(map.getZoom(), 13), {
      animate: true,
      duration: 0.8,
    });
  };

  const fitRoute = () => {
    onFollowingChange(false);
    map.fitBounds(L.latLngBounds(routeCoordinates as [number, number][]), {
      padding: [42, 42],
      animate: true,
      duration: 0.8,
    });
  };

  return (
    <div className="live-map-controls" aria-label="Map controls">
      <button type="button" onClick={recenter} className={following ? 'active' : ''}>
        <span aria-hidden="true">◎</span> Recenter
      </button>
      <button type="button" onClick={fitRoute}>
        <span aria-hidden="true">⌗</span> Fit Route
      </button>
    </div>
  );
};

type LiveJourneyMapProps = { progress: number; remainingMinutes: number; running: boolean; route: { vehicle: string; arrival: string } };

const LiveJourneyMap = ({ progress: journeyProgress, remainingMinutes, running, route }: LiveJourneyMapProps) => {
  const [following, setFollowing] = useState(false);
  const [tileError, setTileError] = useState(false);

  const vehiclePosition = useMemo<Position>(() => {
    const routeProgress = journeyProgress * (routeCoordinates.length - 1);
    const segmentIndex = Math.min(Math.floor(routeProgress), routeCoordinates.length - 2);
    const segmentProgress = routeProgress - segmentIndex;
    return interpolatePosition(
      asPosition(routeCoordinates[segmentIndex]),
      asPosition(routeCoordinates[segmentIndex + 1]),
      segmentProgress,
    );
  }, [journeyProgress]);

  const segmentIndex = Math.min(
    Math.floor(journeyProgress * (routeCoordinates.length - 1)),
    routeCoordinates.length - 2,
  );
  const completedRoute = [
    ...routeCoordinates.slice(0, segmentIndex + 1).map(asPosition),
    vehiclePosition,
  ];
  const remainingRoute = [
    vehiclePosition,
    ...routeCoordinates.slice(segmentIndex + 1).map(asPosition),
  ];

  const markerIcons = useMemo(() => ({
    start: createMarkerIcon('marker-start', 'C'),
    vehicle: createMarkerIcon('marker-vehicle', '<i></i>'),
    nextStop: createMarkerIcon('marker-next-stop', '•'),
    destination: createMarkerIcon('marker-destination', 'K'),
  }), []);

  return (
    <section className="live-map" aria-label="Simulated route map from Colombo to KDU Ratmalana">
      <MapContainer
        bounds={routeCoordinates}
        boundsOptions={{ padding: [32, 32] }}
        scrollWheelZoom={false}
        zoomControl
        className="live-leaflet-map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          eventHandlers={{ tileerror: () => setTileError(true) }}
        />
        <Polyline positions={remainingRoute} pathOptions={{ color: '#287dcc', opacity: 0.45, weight: 8 }} />
        <Polyline positions={completedRoute} pathOptions={{ color: '#00d4ff', opacity: 0.95, weight: 6, className: 'route-glow' }} />
        <CircleMarker center={asPosition(startPosition)} radius={5} pathOptions={{ color: '#9af5ff', fillColor: '#00d4ff', fillOpacity: 1, weight: 2 }} />
        <Marker position={asPosition(startPosition)} icon={markerIcons.start} />
        <Marker position={vehiclePosition} icon={markerIcons.vehicle} />
        <Marker position={asPosition(nextStopPosition)} icon={markerIcons.nextStop} />
        <Marker position={asPosition(destinationPosition)} icon={markerIcons.destination} />
        <MapInteractionEvents onFollowingChange={setFollowing} />
        <MapControls vehiclePosition={vehiclePosition} following={following} running={running} onFollowingChange={setFollowing} />
      </MapContainer>

      <div className="live-map-status">
        <div className="live-status-heading"><span className="live-status-dot" /> DEMO JOURNEY</div>
        <strong>{remainingMinutes} <small>MIN</small></strong>
        <span className="live-status-muted">remaining</span>
        <dl>
          <div><dt>Current</dt><dd>{route.vehicle}</dd></div>
          <div><dt>Next</dt><dd>{journeyProgress === 1 ? "Arrived" : "KDU Ratmalana"}</dd></div>
          <div><dt>ETA</dt><dd>{route.arrival}</dd></div>
          <div><dt>Status</dt><dd className="status-on-time">{journeyProgress === 1 ? "Arrived" : running ? "Simulating" : "Paused"}</dd></div>
        </dl>
      </div>

      {tileError && (
        <div className="live-map-fallback" role="status">Map tiles unavailable. Demo route still shown.</div>
      )}
    </section>
  );
};

export default LiveJourneyMap;
