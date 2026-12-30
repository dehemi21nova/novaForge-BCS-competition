import test from 'node:test';
import assert from 'node:assert/strict';
import { DEMO_ROUTES, DEMO_ROUTE_COORDINATES, DEMO_DURATION_MS, getRemainingMinutes, normalizeDestination } from '../src/data/demoJourney.js';

test('typed and selected KDU destinations resolve to the same destination', () => {
  const expected = { id: 'kdu', name: 'KDU Ratmalana' };
  for (const value of ['KDU', '  kdu Ratmalana ', { id: 'kdu', name: 'KDU Ratmalana' }]) {
    assert.deepEqual(normalizeDestination(value), expected);
  }
});
test('generic destinations and empty input normalize consistently', () => {
  assert.deepEqual(normalizeDestination(' City Hub '), { id: 'cityhub', name: 'City Hub' });
  assert.deepEqual(normalizeDestination('   '), { id: '', name: '' });
});
test('each route has an ID, valid time, sample fare and shared demo map', () => {
  assert.equal(new Set(DEMO_ROUTES.map((route) => route.id)).size, 3);
  for (const route of DEMO_ROUTES) {
    assert.ok(route.time > 0 && Number(route.price) > 0);
    assert.ok(route.vehicle && route.image);
  }
  assert.ok(DEMO_ROUTE_COORDINATES.length > 1);
  assert.equal(DEMO_DURATION_MS, 90000);
});
test('remaining minutes clamps progress and reaches zero at arrival', () => {
  assert.equal(getRemainingMinutes(38, -1), 38);
  assert.equal(getRemainingMinutes(38, .5), 19);
  assert.equal(getRemainingMinutes(31, 1), 0);
  assert.equal(getRemainingMinutes(44, 2), 0);
});
