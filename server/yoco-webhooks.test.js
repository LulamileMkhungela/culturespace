import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { verifyYocoWebhook } from './yoco-webhooks.js';

function makeSignedRequest({ body = '{"type":"payment.succeeded"}', timestamp = String(Math.floor(Date.now() / 1000)), key = Buffer.from('local-test-webhook-key'), signaturePrefix = '' } = {}) {
  const webhookId = 'evt_test_culture_space';
  const rawBody = Buffer.from(body, 'utf8');
  const secret = `whsec_${key.toString('base64')}`;
  const signedContent = `${webhookId}.${timestamp}.${rawBody.toString('utf8')}`;
  const signature = createHmac('sha256', key).update(signedContent, 'utf8').digest('base64');
  return {
    headers: {
      'webhook-id': webhookId,
      'webhook-timestamp': timestamp,
      'webhook-signature': `${signaturePrefix}v1,${signature}`,
    },
    rawBody,
    secret,
    timestamp,
  };
}

test('accepts a correctly signed webhook with the original raw body', () => {
  const request = makeSignedRequest();
  assert.deepEqual(verifyYocoWebhook(request), { ok: true });
});

test('supports multiple versioned signatures while requiring a matching v1 signature', () => {
  const request = makeSignedRequest({ signaturePrefix: 'v0,not-a-valid-signature ' });
  assert.deepEqual(verifyYocoWebhook(request), { ok: true });
});

test('rejects a body that was changed after signing', () => {
  const request = makeSignedRequest();
  request.rawBody = Buffer.from(`${request.rawBody.toString('utf8')} `, 'utf8');
  assert.equal(verifyYocoWebhook(request).reason, 'signature_mismatch');
});

test('rejects stale timestamps and missing signature headers', () => {
  const request = makeSignedRequest();
  assert.equal(verifyYocoWebhook({ ...request, now: Number(request.timestamp) * 1000 + 181_000 }).reason, 'timestamp_outside_tolerance');
  assert.equal(verifyYocoWebhook({ ...request, headers: {} }).reason, 'signature_headers_missing');
});

test('rejects malformed secrets and non-raw request bodies', () => {
  const request = makeSignedRequest();
  assert.equal(verifyYocoWebhook({ ...request, secret: 'whsec_not-base64!' }).reason, 'secret_invalid');
  assert.equal(verifyYocoWebhook({ ...request, rawBody: null }).reason, 'raw_body_missing');
});
