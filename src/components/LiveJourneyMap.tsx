import React, { useEffect, useMemo, useRef, useState } from 'react';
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

const routeCoordinates: LatLngExpression[] = [
  [6.9271, 79.8612],
  [6.9108, 79.8737],
  [6.8878, 79.8773],
  [6.8587, 79.8763],
  [6.8321, 79.8795],
  [6.8156, 79.8816],
];

const startPosition = routeCoordinates[0];
const nextStopPosition = routeCoordinates[3];
const destinationPosition = routeCoordinates[routeCoordinates.length - 1];
const totalJourneySeconds = 90;

type Position = [number, number];

type MapControlsProps = {
  vehiclePosition: Position;
  following: boolean;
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

const MapControls = ({ vehiclePosition, following, onFollowingChange }: MapControlsProps) => {
  const map = useMap();
  const vehiclePositionRef = useRef(vehiclePosition);
  const followingRef = useRef(following);

  vehiclePositionRef.current = vehiclePosition;
  followingRef.current = following;

  useEffect(() => {
    const followTimer = window.setInterval(() => {
      if (followingRef.current) {
        map.panTo(vehiclePositionRef.current, { animate: true, duration: 0.8 });
      }
    }, 1200);

    return () => window.clearInterval(followTimer);
  }, [map]);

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

const LiveJourneyMap = () => {
  const [journeyProgress, setJourneyProgress] = useState(0);
  const [following, setFollowing] = useState(true);
  const [tileError, setTileError] = useState(false);
  const journeyStartRef = useRef<number | null>(null);

  useEffect(() => {
    let animationFrame = 0;

    const animateJourney = (timestamp: number) => {
      if (journeyStartRef.current === null) journeyStartRef.current = timestamp;
      const elapsedSeconds = (timestamp - journeyStartRef.current) / 1000;
      setJourneyProgress(Math.min(elapsedSeconds / totalJourneySeconds, 1));
      animationFrame = window.requestAnimationFrame(animateJourney);
    };

    animationFrame = window.requestAnimationFrame(animateJourney);
    return () => window.cancelAnimationFrame(animationFrame);
  }, []);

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
  const remainingMinutes = Math.max(1, Math.ceil((1 - journeyProgress) * 18));

  const markerIcons = useMemo(() => ({
    start: createMarkerIcon('marker-start', 'C'),
    vehicle: createMarkerIcon('marker-vehicle', '<i></i>'),
    nextStop: createMarkerIcon('marker-next-stop', '•'),
    destination: createMarkerIcon('marker-destination', 'K'),
  }), []);

  return (
    <section className="live-map" aria-label="Live route map from Colombo to KDU Ratmalana">
      <MapContainer
        center={asPosition(routeCoordinates[2])}
        zoom={12}
        scrollWheelZoom
        zoomControl
        className="live-leaflet-map"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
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
        <MapControls vehiclePosition={vehiclePosition} following={following} onFollowingChange={setFollowing} />
      </MapContainer>

      <div className="live-map-status" aria-live="polite">
        <div className="live-status-heading"><span className="live-status-dot" /> LIVE JOURNEY</div>
        <strong>{remainingMinutes} <small>MIN</small></strong>
        <span className="live-status-muted">remaining</span>
        <dl>
          <div><dt>Current</dt><dd>HyperRail H7</dd></div>
          <div><dt>Next</dt><dd>Ratmalana Hub</dd></div>
          <div><dt>ETA</dt><dd>09:18</dd></div>
          <div><dt>Status</dt><dd className="status-on-time">On Time</dd></div>
        </dl>
      </div>

      {tileError && (
        <div className="live-map-fallback" role="status">Map temporarily unavailable</div>
      )}
    </section>
  );
};

export default LiveJourneyMap;
