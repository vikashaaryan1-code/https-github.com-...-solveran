import test from 'node:test';
import assert from 'node:assert/strict';

/**
 * Acceptance Criteria Smoke Tests (AUR-301, AUR-801, AUR-1001)
 * Run after starting apps/api: node --test test/api.test.ts
 */
const API_BASE = process.env.API_URL || 'http://localhost:4000/api/v1';

test('GET /countries/AE/config returns UAE DLD/Trakheesi adapter', async () => {
  const res = await fetch(`${API_BASE}/countries/AE/config`);
  assert.equal(res.status, 200);
  const body = (await res.json()) as { currency: string; privacy_law: string };
  assert.equal(body.currency, 'AED');
  assert.equal(body.privacy_law, 'UAE_PDPL');
});

test('POST /bookings enforces Idempotency-Key and prevents concurrent double booking', async () => {
  const propId = '22222222-2222-2222-2222-222222222202';
  const key = `test-idem-${Date.now()}`;

  const first = await fetch(`${API_BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
    body: JSON.stringify({ property_id: propId, booking_amount: 50000, currency: 'AED' }),
  });
  assert.equal(first.status, 201);

  // Replay with same Idempotency-Key returns same booking safely
  const replay = await fetch(`${API_BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
    body: JSON.stringify({ property_id: propId, booking_amount: 50000, currency: 'AED' }),
  });
  assert.equal(replay.status, 200);

  // Different key for same property must return 409 Conflict
  const conflict = await fetch(`${API_BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': `${key}-other` },
    body: JSON.stringify({ property_id: propId, booking_amount: 50000, currency: 'AED' }),
  });
  assert.equal(conflict.status, 409);
});
