import { createHmac, timingSafeEqual } from 'node:crypto';

export const YOCO_WEBHOOK_TOLERANCE_SECONDS = 180;

function readHeader(headers, name) {
  const value = headers?.[name] ?? headers?.[name.toLowerCase()];
  return typeof value === 'string' ? value.trim() : '';
}

function decodeWebhookSecret(secret) {
  const value = String(secret || '').trim();
  const encoded = value.startsWith('whsec_') ? value.slice('whsec_'.length) : value;
  if (!encoded || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return null;
  const key = Buffer.from(encoded, 'base64');
  return key.length > 0 ? key : null;
}

function signatureMatches(provided, expected) {
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(provided)) return false;
  const actualBytes = Buffer.from(provided, 'base64');
  const expectedBytes = Buffer.from(expected, 'base64');
  return actualBytes.length === expectedBytes.length && timingSafeEqual(actualBytes, expectedBytes);
}

/** Verify Yoco's Standard Webhooks signature against the untouched request body. */
export function verifyYocoWebhook({ headers, rawBody, secret, now = Date.now(), toleranceSeconds = YOCO_WEBHOOK_TOLERANCE_SECONDS }) {
  if (!Buffer.isBuffer(rawBody)) return { ok: false, reason: 'raw_body_missing' };

  const webhookId = readHeader(headers, 'webhook-id');
  const timestamp = readHeader(headers, 'webhook-timestamp');
  const signatureHeader = readHeader(headers, 'webhook-signature');
  if (!webhookId || !timestamp || !signatureHeader) return { ok: false, reason: 'signature_headers_missing' };
  if (!/^\d{1,12}$/.test(timestamp)) return { ok: false, reason: 'timestamp_invalid' };

  const timestampSeconds = Number(timestamp);
  const nowSeconds = Math.floor(now / 1000);
  if (Math.abs(nowSeconds - timestampSeconds) > toleranceSeconds) return { ok: false, reason: 'timestamp_outside_tolerance' };

  const key = decodeWebhookSecret(secret);
  if (!key) return { ok: false, reason: 'secret_invalid' };

  const signedContent = `${webhookId}.${timestamp}.${rawBody.toString('utf8')}`;
  const expected = createHmac('sha256', key).update(signedContent, 'utf8').digest('base64');
  const signatures = signatureHeader.split(/\s+/).flatMap((part) => {
    const comma = part.indexOf(',');
    if (comma === -1 || part.slice(0, comma) !== 'v1') return [];
    return [part.slice(comma + 1)];
  });

  if (signatures.some((signature) => signatureMatches(signature, expected))) return { ok: true };
  return { ok: false, reason: 'signature_mismatch' };
}
