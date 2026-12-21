import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { nanoid } from 'nanoid';
import { validateAndQuoteOrder } from './order-domain.js';
import { verifyYocoWebhook } from './yoco-webhooks.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const ORDERS_FILE = path.join(__dirname, 'orders.json');
const PORT = Number(process.env.PORT || 4000);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const YOCO_SECRET_KEY = (process.env.YOCO_SECRET_KEY || '').trim();
const YOCO_WEBHOOK_SECRET = (process.env.YOCO_WEBHOOK_SECRET || '').trim();
const WHATSAPP_NUMBER = String(process.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');
const YOCO_API_URL = 'https://payments.yoco.com/api/checkouts';

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});
app.use(express.json({
  limit: '64kb',
  verify(req, _res, buffer) {
    if (req.originalUrl.split('?')[0] === '/api/webhooks/yoco') req.rawBody = Buffer.from(buffer);
  },
}));

// ---------- tiny JSON order store ----------
function readOrders() {
  try {
    if (!fs.existsSync(ORDERS_FILE)) return [];
    const parsed = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8') || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeOrders(orders) {
  const temporaryFile = `${ORDERS_FILE}.${process.pid}.${nanoid(6)}.tmp`;
  try {
    fs.writeFileSync(temporaryFile, JSON.stringify(orders, null, 2), { encoding: 'utf8', mode: 0o600 });
    fs.renameSync(temporaryFile, ORDERS_FILE);
  } catch (error) {
    try { fs.rmSync(temporaryFile, { force: true }); } catch {}
    throw error;
  }
}

function saveOrder(order) {
  const orders = readOrders();
  orders.push(order);
  writeOrders(orders);
  return order;
}

function updateOrder(id, patch) {
  const orders = readOrders();
  const index = orders.findIndex((order) => order.id === id);
  if (index === -1) return null;
  orders[index] = { ...orders[index], ...patch, updatedAt: new Date().toISOString() };
  writeOrders(orders);
  return orders[index];
}

function getOrder(id) {
  return readOrders().find((order) => order.id === id) || null;
}

function makeOrderRef() {
  const date = new Date();
  const year = String(date.getFullYear()).slice(-2);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = nanoid(6).toUpperCase().replace(/[^A-Z0-9]/g, 'X');
  return `CS-${year}${month}${day}-${random}`;
}

function createOrder(quote, paymentMethod) {
  const now = new Date().toISOString();
  const statuses = {
    cod: { status: 'pending_cod', paymentStatus: 'pay_on_delivery' },
    whatsapp: { status: 'pending_whatsapp', paymentStatus: 'pending_whatsapp' },
    yoco: { status: 'pending_payment', paymentStatus: 'unpaid' },
  };
  const payment = statuses[paymentMethod];
  const order = {
    // A longer, unguessable ID doubles as the private order-lookup token.
    id: nanoid(),
    ref: makeOrderRef(),
    ...payment,
    paymentMethod,
    customer: quote.customer,
    delivery: quote.delivery,
    items: quote.items,
    totals: quote.totals,
    createdAt: now,
    updatedAt: now,
  };
  return saveOrder(order);
}

function getPublicBaseUrl(req) {
  const configured = (process.env.PUBLIC_BASE_URL || '').trim();
  if (configured) {
    let url;
    try {
      url = new URL(configured);
    } catch {
      throw new Error('PUBLIC_BASE_URL must be a valid absolute URL.');
    }
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) {
      throw new Error('PUBLIC_BASE_URL must use HTTP or HTTPS and must not contain credentials.');
    }
    if (IS_PRODUCTION && url.protocol !== 'https:') {
      throw new Error('PUBLIC_BASE_URL must use HTTPS in production.');
    }
    return url.origin;
  }

  if (IS_PRODUCTION) throw new Error('PUBLIC_BASE_URL must be configured before enabling live Yoco checkout.');
  const host = req.get('host');
  if (!host) throw new Error('Could not determine the local site URL.');
  return `${req.protocol}://${host}`;
}

function sendOrderValidationError(res, result) {
  return res.status(result.status || 400).json({
    error: result.error,
    ...(result.totals ? { totals: result.totals } : {}),
  });
}

function handleOrderCreation(paymentMethod) {
  return (req, res) => {
    const quote = validateAndQuoteOrder(req.body);
    if (!quote.ok) return sendOrderValidationError(res, quote);
    const order = createOrder(quote, paymentMethod);
    return res.status(201).json({ ok: true, order });
  };
}

// ---------- routes ----------
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'culturespace' });
});

// Expose only public availability flags so checkout can avoid offering methods that
// the current deployment cannot complete. Never return payment credentials.
app.get('/api/checkout/config', (req, res) => {
  let yocoMode = 'unavailable';
  if (!YOCO_SECRET_KEY && !IS_PRODUCTION) {
    yocoMode = 'demo';
  } else if (YOCO_SECRET_KEY && YOCO_WEBHOOK_SECRET) {
    try {
      getPublicBaseUrl(req);
      yocoMode = 'live';
    } catch {
      // Keep live card checkout disabled until all server configuration is valid.
    }
  }
  res.setHeader('Cache-Control', 'no-store');
  return res.json({ yocoMode, whatsappEnabled: Boolean(WHATSAPP_NUMBER) });
});

app.post('/api/orders/cod', handleOrderCreation('cod'));
app.post('/api/orders/whatsapp', (req, res) => {
  if (!WHATSAPP_NUMBER) {
    return res.status(503).json({ error: 'WhatsApp ordering is not configured yet. Please choose cash on delivery or contact us by email.' });
  }
  return handleOrderCreation('whatsapp')(req, res);
});

app.post('/api/checkout/yoco', async (req, res) => {
  const quote = validateAndQuoteOrder(req.body);
  if (!quote.ok) return sendOrderValidationError(res, quote);

  // Demo payments are only available on non-production environments.
  if (!YOCO_SECRET_KEY) {
    if (IS_PRODUCTION) {
      return res.status(503).json({ error: 'Online card payments are not configured. Please choose another payment method.' });
    }
    const order = createOrder(quote, 'yoco');
    const demoOrder = updateOrder(order.id, { status: 'pending_payment_demo', paymentStatus: 'demo_pending' });
    return res.status(201).json({
      ok: true,
      orderId: order.id,
      demo: true,
      redirectUrl: `/order/${order.id}?demo=1`,
      order: demoOrder,
    });
  }

  if (!YOCO_WEBHOOK_SECRET) {
    return res.status(503).json({ error: 'Yoco payment confirmation is not configured. Please choose another payment method.' });
  }

  let baseUrl;
  try {
    baseUrl = getPublicBaseUrl(req);
  } catch (error) {
    console.error('Yoco configuration error:', error.message);
    return res.status(503).json({ error: 'Online card payments are temporarily unavailable. Please choose another payment method.' });
  }

  const order = createOrder(quote, 'yoco');
  const amountInCents = Math.round(order.totals.total * 100);
  if (!Number.isSafeInteger(amountInCents) || amountInCents < 200) {
    updateOrder(order.id, { status: 'payment_error', paymentStatus: 'error' });
    return res.status(400).json({ error: 'This order total is not valid for Yoco checkout.' });
  }

  const lineItems = order.items.map((item) => ({
    displayName: item.name,
    quantity: item.qty,
    pricingDetails: { price: Math.round(item.price * 100) },
  }));
  if (order.totals.delivery > 0) {
    lineItems.push({
      displayName: 'Nationwide delivery',
      quantity: 1,
      pricingDetails: { price: Math.round(order.totals.delivery * 100) },
    });
  }

  const payload = {
    amount: amountInCents,
    currency: 'ZAR',
    cancelUrl: `${baseUrl}/checkout?cancelled=1&orderId=${encodeURIComponent(order.id)}`,
    successUrl: `${baseUrl}/order/${encodeURIComponent(order.id)}?paid=1`,
    failureUrl: `${baseUrl}/order/${encodeURIComponent(order.id)}?failed=1`,
    metadata: {
      orderId: order.id,
      orderRef: order.ref,
    },
    lineItems,
  };

  try {
    const response = await fetch(YOCO_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${YOCO_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error('Yoco checkout request failed with HTTP', response.status);
      updateOrder(order.id, { status: 'payment_error', paymentStatus: 'error' });
      return res.status(502).json({ error: 'Could not create a Yoco checkout. Please try again or choose another payment method.' });
    }

    let redirectUrl;
    try {
      redirectUrl = new URL(data.redirectUrl);
    } catch {
      redirectUrl = null;
    }
    if (!redirectUrl || redirectUrl.protocol !== 'https:' || !(redirectUrl.hostname === 'yoco.com' || redirectUrl.hostname.endsWith('.yoco.com'))) {
      console.error('Yoco returned an invalid checkout redirect URL.');
      updateOrder(order.id, { status: 'payment_error', paymentStatus: 'error' });
      return res.status(502).json({ error: 'Yoco returned an invalid checkout link. Please try again.' });
    }

    const updated = updateOrder(order.id, {
      yocoCheckoutId: typeof data.id === 'string' ? data.id : undefined,
      yocoRedirectUrl: redirectUrl.toString(),
      paymentStatus: 'redirected',
    });
    return res.status(201).json({
      ok: true,
      orderId: order.id,
      redirectUrl: redirectUrl.toString(),
      yocoCheckoutId: updated?.yocoCheckoutId || null,
    });
  } catch (error) {
    console.error('Yoco checkout connection failed:', error.name || 'Error');
    updateOrder(order.id, { status: 'payment_error', paymentStatus: 'error' });
    return res.status(502).json({ error: 'Could not connect to Yoco. Please try again or choose another payment method.' });
  }
});

app.get('/api/orders/:id', (req, res) => {
  if (!/^[A-Za-z0-9_-]{6,32}$/.test(req.params.id)) return res.status(404).json({ error: 'Order not found.' });
  const order = getOrder(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  res.setHeader('Cache-Control', 'no-store');
  return res.json({ ok: true, order });
});

app.post('/api/orders/:id/confirm-demo', (req, res) => {
  if (IS_PRODUCTION || YOCO_SECRET_KEY) return res.status(403).json({ error: 'Demo payments are disabled.' });
  const order = getOrder(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.paymentStatus === 'paid_demo') return res.json({ ok: true, order });
  if (order.paymentMethod !== 'yoco' || order.paymentStatus !== 'demo_pending' || order.status !== 'pending_payment_demo') {
    return res.status(400).json({ error: 'This order is not awaiting a demo payment.' });
  }
  const updated = updateOrder(order.id, {
    status: 'paid',
    paymentStatus: 'paid_demo',
    paidAt: new Date().toISOString(),
  });
  return res.json({ ok: true, order: updated });
});

app.post('/api/orders/:id/cancel', (req, res) => {
  if (IS_PRODUCTION || YOCO_SECRET_KEY) return res.status(403).json({ error: 'Demo payment actions are disabled.' });
  const order = getOrder(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.paymentMethod !== 'yoco' || order.paymentStatus !== 'demo_pending' || order.status !== 'pending_payment_demo') {
    return res.status(400).json({ error: 'Only a pending demo payment can be cancelled here.' });
  }
  const updated = updateOrder(order.id, { status: 'cancelled', paymentStatus: 'cancelled' });
  return res.json({ ok: true, order: updated });
});

app.post('/api/webhooks/yoco', (req, res) => {
  if (!YOCO_WEBHOOK_SECRET) {
    console.error('Yoco webhook received but YOCO_WEBHOOK_SECRET is not configured.');
    return res.status(503).json({ error: 'Webhook verification is not configured.' });
  }

  const verification = verifyYocoWebhook({
    headers: req.headers,
    rawBody: req.rawBody,
    secret: YOCO_WEBHOOK_SECRET,
  });
  if (!verification.ok) {
    console.warn('Rejected Yoco webhook:', verification.reason);
    return res.status(401).json({ error: 'Invalid webhook signature.' });
  }

  let event;
  try {
    event = JSON.parse(req.rawBody.toString('utf8'));
  } catch {
    return res.status(400).json({ error: 'Invalid webhook payload.' });
  }

  if (event?.type !== 'payment.succeeded') return res.status(200).json({ received: true });
  const payment = event.payload && typeof event.payload === 'object' ? event.payload : {};
  const orderId = payment.metadata?.orderId;
  if (typeof orderId !== 'string' || !/^[A-Za-z0-9_-]{6,32}$/.test(orderId)) {
    return res.status(200).json({ received: true });
  }

  const order = getOrder(orderId);
  if (!order || order.paymentMethod !== 'yoco') return res.status(200).json({ received: true });
  if (order.paymentStatus === 'paid') return res.status(200).json({ received: true });
  if (order.status === 'cancelled' || order.paymentStatus === 'cancelled') {
    console.warn('Ignored payment event for a cancelled order:', order.ref);
    return res.status(200).json({ received: true });
  }

  // Cross-check any payment details Yoco provides before marking the order as paid.
  if (payment.amount != null && Number(payment.amount) !== Math.round(order.totals.total * 100)) {
    console.warn('Ignored Yoco payment with an unexpected amount for order:', order.ref);
    return res.status(200).json({ received: true });
  }
  if (payment.currency != null && String(payment.currency).toUpperCase() !== 'ZAR') {
    console.warn('Ignored Yoco payment with an unexpected currency for order:', order.ref);
    return res.status(200).json({ received: true });
  }
  const checkoutId = payment.checkoutId || payment.checkout?.id || payment.metadata?.checkoutId;
  if (order.yocoCheckoutId && checkoutId && checkoutId !== order.yocoCheckoutId) {
    console.warn('Ignored Yoco payment for a different checkout on order:', order.ref);
    return res.status(200).json({ received: true });
  }

  try {
    updateOrder(order.id, {
      status: 'paid',
      paymentStatus: 'paid',
      paidAt: new Date().toISOString(),
      yocoPaymentId: payment.id || null,
      yocoCheckoutId: checkoutId || order.yocoCheckoutId || null,
      yocoWebhookEventId: typeof event.id === 'string' ? event.id : null,
    });
    console.log(`[yoco webhook] order ${order.ref} marked paid`);
    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('Could not persist Yoco payment confirmation:', error.message);
    // A 5xx lets Yoco retry transient storage failures.
    return res.status(500).json({ error: 'Could not persist payment confirmation.' });
  }
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'API route not found.' }));

// ---------- static frontend (production) ----------
const distPath = path.join(ROOT, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    return res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.use((error, req, res, _next) => {
  if (req.path.startsWith('/api')) {
    const status = error?.type === 'entity.too.large' ? 413 : 400;
    return res.status(status).json({ error: status === 413 ? 'Request is too large.' : 'Invalid request body.' });
  }
  console.error('Unhandled server error:', error?.message || 'Unknown error');
  return res.status(500).send('Internal server error.');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Culture Space server listening on 0.0.0.0:${PORT}`);
  console.log(`Yoco configured: ${YOCO_SECRET_KEY ? 'yes' : IS_PRODUCTION ? 'no (live checkout disabled)' : 'no (local demo mode)'}`);
});
