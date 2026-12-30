// Illustrative competition scenario — not a live transport or routing feed.
export const DEMO_ROUTE_COORDINATES = [
  [6.9271, 79.8612],
  [6.9108, 79.8737],
  [6.8878, 79.8773],
  [6.8587, 79.8763],
  [6.8321, 79.8795],
  [6.8156, 79.8816],
];

export const DEMO_ROUTES = [
  { id: 'smart', label: 'SMART PICK', time: 38, arrival: '09:18', price: '850', accent: 'cyan', detail: '99% on-time', vehicle: 'Pod', image: 'a.jpeg' },
  { id: 'fastest', label: 'FASTEST', time: 31, arrival: '09:11', price: '850', accent: 'violet', detail: '92% on-time', vehicle: 'Rail', image: 'b.jpeg' },
  { id: 'greenest', label: 'GREENEST', time: 44, arrival: '09:24', price: '700', accent: 'green', detail: 'Lower emissions', vehicle: 'Shuttle', image: 'c.jpeg' },
];

export const DEMO_DURATION_MS = 90_000;

export function normalizeDestination(destination) {
  const name = (typeof destination === 'string' ? destination : destination?.name || '').trim();
  const id = typeof destination === 'object' && destination?.id
    ? destination.id
    : name.toLowerCase().replace(/\s+/g, '-');
  const isKdu = ['kdu', 'kdu-ratmalana'].includes(id);
  return { id: isKdu ? 'kdu' : id === 'city-hub' ? 'cityhub' : id, name: isKdu ? 'KDU Ratmalana' : name };
}

export function getRemainingMinutes(duration, progress) {
  return Math.ceil(Math.max(0, 1 - Math.min(1, Math.max(0, progress))) * duration);
}
