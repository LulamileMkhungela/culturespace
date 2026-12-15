import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { nanoid } from 'nanoid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const ORDERS_FILE = path.join(__dirname, 'orders.json');
const PORT = process.env.PORT || 4000;
const YOCO_SECRET_KEY = process.env.YOCO_SECRET_KEY || '';
const YOCO_API_URL = 'https://payments.yoco.com/api/checkouts';

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// ---------- tiny JSON "db" ----------
function readOrders() {
  try {
    if (!fs.existsSync(ORDERS_FILE)) return [];
    const raw = fs.readFileSync(ORDERS_FILE, 'utf-8');
    return JSON.parse(raw || '[]');
  } catch {
    return [];
  }
}
function writeOrders(orders) {
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));
}
function saveOrder(order) {
  const orders = readOrders();
  orders.push(order);
  writeOrders(orders);
  return order;
}
function updateOrder(id, patch) {
  const orders = readOrders();
  const idx = orders.findIndex((o) => o.id === id);
  if (idx === -1) return null;
  orders[idx] = { ...orders[idx], ...patch, updatedAt: new Date().toISOString() };
  writeOrders(orders);
  return orders[idx];
}
function getOrder(id) {
  return readOrders().find((o) => o.id === id) || null;
}

function makeOrderRef() {
  const d = new Date();
  const y = String(d.getFullYear()).slice(-2);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const rand = nanoid(6).toUpperCase().replace(/[^A-Z0-9]/g, 'X');
  return `CS-${y}${m}${day}-${rand}`;
}

function validateOrderPayload(body) {
  const errors = [];
  if (!body || typeof body !== 'object') return ['Invalid request body.'];
  const { customer, delivery, items, totals } = body;
  if (!customer?.firstName?.trim()) errors.push('First name is required.');
  if (!customer?.lastName?.trim()) errors.push('Last name is required.');
  if (!customer?.email?.trim()) errors.push('Email is required.');
  if (!customer?.phone?.trim()) errors.push('Phone is required.');
  if (!delivery?.address1?.trim()) errors.push('Address is required.');
  if (!delivery?.city?.trim()) errors.push('City is required.');
  if (!delivery?.province?.trim()) errors.push('Province is required.');
  if (!delivery?.postalCode?.trim()) errors.push('Postal code is required.');
  if (!Array.isArray(items) || items.length === 0) errors.push('Cart is empty.');
  if (!totals || typeof totals.total !== 'number') errors.push('Totals are missing.');
  return errors;
}

function baseUrlFromReq(req) {
  // Prefer explicit env (useful in production), else infer.
  if (process.env.PUBLIC_BASE_URL) return process.env.PUBLIC_BASE_URL.replace(/\/$/, '');
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'http';
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  return `${proto}://${host}`;
}

function normaliseItems(items) {
  return (items || []).map((i) => ({
    productId: String(i.productId || ''),
    name: String(i.name || ''),
    price: Number(i.price || 0),
    qty: Math.max(1, Math.min(99, Number(i.qty || 1))),
    size: String(i.size || 'One Size'),
    color: String(i.color || 'Default'),
    image: String(i.image || ''),
    lineTotal: Number(i.price || 0) * Math.max(1, Math.min(99, Number(i.qty || 1))),
  }));
}

// ---------- routes ----------
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'culturespace', yocoConfigured: Boolean(YOCO_SECRET_KEY) });
});

// Create cash or card on delivery order
app.post('/api/orders/cod', (req, res) => {
  const errors = validateOrderPayload(req.body);
  if (errors.length) return res.status(400).json({ error: errors[0], errors });

  const { customer, delivery, items, totals, notes } = req.body;
  const order = {
    id: nanoid(12),
    ref: makeOrderRef(),
    status: 'pending_cod',
    paymentMethod: 'cod',
    paymentStatus: 'pay_on_delivery',
    customer: {
      firstName: customer.firstName.trim(),
      lastName: customer.lastName.trim(),
      email: customer.email.trim(),
      phone: customer.phone.trim(),
    },
    delivery: {
      address1: delivery.address1.trim(),
      address2: (delivery.address2 || '').trim(),
      city: delivery.city.trim(),
      province: delivery.province.trim(),
      postalCode: delivery.postalCode.trim(),
      country: delivery.country || 'South Africa',
      notes: (delivery.notes || notes || '').trim(),
    },
    items: normaliseItems(items),
    totals: {
      subtotal: Number(totals.subtotal || 0),
      delivery: Number(totals.delivery || 0),
      total: Number(totals.total || 0),
      currency: 'ZAR',
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  saveOrder(order);
  res.status(201).json({ ok: true, order });
});

// Create WhatsApp order (records order, frontend opens WhatsApp)
app.post('/api/orders/whatsapp', (req, res) => {
  const errors = validateOrderPayload(req.body);
  if (errors.length) return res.status(400).json({ error: errors[0], errors });

  const { customer, delivery, items, totals, notes } = req.body;
  const order = {
    id: nanoid(12),
    ref: makeOrderRef(),
    status: 'pending_whatsapp',
    paymentMethod: 'whatsapp',
    paymentStatus: 'pending_whatsapp',
    customer: {
      firstName: customer.firstName.trim(),
      lastName: customer.lastName.trim(),
      email: customer.email.trim(),
      phone: customer.phone.trim(),
    },
    delivery: {
      address1: delivery.address1.trim(),
      address2: (delivery.address2 || '').trim(),
      city: delivery.city.trim(),
      province: delivery.province.trim(),
      postalCode: delivery.postalCode.trim(),
      country: delivery.country || 'South Africa',
      notes: (delivery.notes || notes || '').trim(),
    },
    items: normaliseItems(items),
    totals: {
      subtotal: Number(totals.subtotal || 0),
      delivery: Number(totals.delivery || 0),
      total: Number(totals.total || 0),
      currency: 'ZAR',
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  saveOrder(order);
  res.status(201).json({ ok: true, order });
});

// Create Yoco checkout
app.post('/api/checkout/yoco', async (req, res) => {
  const errors = validateOrderPayload(req.body);
  if (errors.length) return res.status(400).json({ error: errors[0], errors });

  const { customer, delivery, items, totals, notes } = req.body;
  const baseUrl = baseUrlFromReq(req);

  const order = {
    id: nanoid(12),
    ref: makeOrderRef(),
    status: 'pending_payment',
    paymentMethod: 'yoco',
    paymentStatus: 'unpaid',
    customer: {
      firstName: customer.firstName.trim(),
      lastName: customer.lastName.trim(),
      email: customer.email.trim(),
      phone: customer.phone.trim(),
    },
    delivery: {
      address1: delivery.address1.trim(),
      address2: (delivery.address2 || '').trim(),
      city: delivery.city.trim(),
      province: delivery.province.trim(),
      postalCode: delivery.postalCode.trim(),
      country: delivery.country || 'South Africa',
      notes: (delivery.notes || notes || '').trim(),
    },
    items: normaliseItems(items),
    totals: {
      subtotal: Number(totals.subtotal || 0),
      delivery: Number(totals.delivery || 0),
      total: Number(totals.total || 0),
      currency: 'ZAR',
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  saveOrder(order);

  // DEMO MODE: if no Yoco key, send the user to the order page where they can simulate payment.
  if (!YOCO_SECRET_KEY) {
    updateOrder(order.id, { paymentStatus: 'demo_pending', status: 'pending_payment_demo' });
    return res.json({
      ok: true,
      orderId: order.id,
      demo: true,
      redirectUrl: `/order/${order.id}?demo=1`,
    });
  }

  // LIVE YOCO MODE
  try {
    const amountInCents = Math.round(Number(totals.total) * 100);
    if (!Number.isFinite(amountInCents) || amountInCents < 200) {
      return res.status(400).json({ error: 'Invalid order total for Yoco checkout (minimum R2.00).' });
    }

    const payload = {
      amount: amountInCents,
      currency: 'ZAR',
      cancelUrl: `${baseUrl}/checkout?cancelled=1&orderId=${encodeURIComponent(order.id)}`,
      successUrl: `${baseUrl}/order/${order.id}?paid=1`,
      failureUrl: `${baseUrl}/order/${order.id}?failed=1`,
      metadata: {
        orderId: order.id,
        orderRef: order.ref,
        customerEmail: order.customer.email,
      },
      lineItems: order.items.map((i) => ({
        displayName: i.name,
        quantity: i.qty,
        pricingDetails: { price: Math.round(Number(i.price) * 100) },
      })),
    };

    const response = await fetch(YOCO_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${YOCO_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error('Yoco checkout error:', response.status, data);
      updateOrder(order.id, { status: 'payment_error', paymentStatus: 'error', paymentError: data?.message || 'Yoco error' });
      return res.status(502).json({ error: 'Could not create Yoco checkout. Please try again or choose cash or card on delivery.' });
    }

    updateOrder(order.id, { yocoCheckoutId: data.id, yocoRedirectUrl: data.redirectUrl, paymentStatus: 'redirected' });
    return res.json({
      ok: true,
      orderId: order.id,
      redirectUrl: data.redirectUrl,
      yocoCheckoutId: data.id,
    });
  } catch (err) {
    console.error('Yoco checkout exception:', err);
    updateOrder(order.id, { status: 'payment_error', paymentStatus: 'error' });
    return res.status(502).json({ error: 'Could not connect to Yoco. Please try again or choose cash or card on delivery.' });
  }
});

// Get order
app.get('/api/orders/:id', (req, res) => {
  const order = getOrder(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  res.json({ ok: true, order });
});

// Confirm demo payment (only for demo_pending orders)
app.post('/api/orders/:id/confirm-demo', (req, res) => {
  const order = getOrder(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });

  // Allow demo confirmation when there is no configured Yoco key OR the order is explicitly demo pending.
  const isDemo = !YOCO_SECRET_KEY || order.paymentStatus === 'demo_pending' || order.status === 'pending_payment_demo';
  if (!isDemo) {
    return res.status(400).json({ error: 'This order is not in demo mode.' });
  }
  if (order.paymentStatus === 'paid') {
    return res.json({ ok: true, order });
  }
  const updated = updateOrder(order.id, {
    status: 'paid',
    paymentStatus: 'paid_demo',
    paidAt: new Date().toISOString(),
  });
  res.json({ ok: true, order: updated });
});

// Cancel demo / mark cancelled
app.post('/api/orders/:id/cancel', (req, res) => {
  const order = getOrder(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.paymentStatus === 'paid') return res.status(400).json({ error: 'Paid orders cannot be cancelled here.' });
  const updated = updateOrder(order.id, { status: 'cancelled', paymentStatus: 'cancelled' });
  res.json({ ok: true, order: updated });
});

// Yoco webhook (for real deployments)
// Note: for production you should verify the webhook signature using the webhook secret.
app.post('/api/webhooks/yoco', (req, res) => {
  try {
    const event = req.body;
    const type = event?.type;
    const payload = event?.payload || {};
    if (type === 'payment.succeeded') {
      const orderId = payload?.metadata?.orderId;
      const checkoutId = payload?.id || payload?.checkoutId;
      if (orderId) {
        const order = getOrder(orderId);
        if (order && order.paymentStatus !== 'paid') {
          updateOrder(orderId, {
            status: 'paid',
            paymentStatus: 'paid',
            paidAt: new Date().toISOString(),
            yocoPaymentId: payload?.id,
            yocoCheckoutId: checkoutId || order.yocoCheckoutId,
          });
          console.log(`[yoco webhook] order ${orderId} marked paid`);
        }
      }
    }
    // Always 200 so Yoco doesn't retry endlessly
    res.status(200).json({ received: true });
  } catch (err) {
    console.error('Webhook error:', err);
    res.status(200).json({ received: true });
  }
});

// ---------- static frontend (production) ----------
const distPath = path.join(ROOT, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Culture Space server running on http://0.0.0.0:${PORT}`);
  console.log(`Yoco configured: ${YOCO_SECRET_KEY ? 'yes' : 'no (demo mode)'}`);
});
