import assert from 'node:assert/strict';
import test from 'node:test';
import { checkAccount } from '../lib/checkout-account';
import { MemberApiError, type MemberProfile } from '../lib/member-api';

const profile: MemberProfile = {
  email: 'customer@example.com',
  expiresAt: '2026-10-10T12:00:00Z',
};

test('a valid session identifies the member', async () => {
  assert.deepEqual(await checkAccount(async () => profile), {
    state: 'member',
    profile,
  });
});

test('a missing or expired session means guest checkout', async () => {
  const check = await checkAccount(async () => {
    throw new MemberApiError('Session expirée', 401);
  });
  assert.deepEqual(check, { state: 'guest' });
});

test('an outage of the member service never blocks the guest checkout', async () => {
  for (const problem of [
    new MemberApiError('Service indisponible', 503),
    new MemberApiError('Réseau coupé', 0),
    new TypeError('Failed to fetch'),
  ]) {
    const check = await checkAccount(async () => {
      throw problem;
    });
    assert.deepEqual(check, { state: 'unavailable' });
  }
});

test('a silent member service is given up after the time limit', async () => {
  const check = await checkAccount(() => new Promise<MemberProfile>(() => {}), 10);
  assert.deepEqual(check, { state: 'unavailable' });
});
