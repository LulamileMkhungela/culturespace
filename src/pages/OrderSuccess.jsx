import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { formatPrice } from '../utils/format.js';
import { useCart } from '../context/CartContext.jsx';
import { getWhatsAppOrderUrl } from '../utils/whatsapp.js';

export default function OrderSuccess() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const { clearCart } = useCart();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [acting, setActing] = useState(false);

  const isDemo = params.get('demo') === '1';
  const placed = params.get('placed') === '1';
  const paidReturn = params.get('paid') === '1';
  const failed = params.get('failed') === '1';

  useEffect(() => {
    let active = true;
    let interval = null;
    let attempts = 0;

    const loadOrder = async (initial = false) => {
      try {
        if (initial) setLoading(true);
        const res = await fetch(`/api/orders/${id}`, { cache: 'no-store' });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Could not load order.');
        if (!active) return;
        setOrder(data.order);
        setError('');
        if (['paid', 'paid_demo'].includes(data.order.paymentStatus) && interval) {
          window.clearInterval(interval);
          interval = null;
        }
      } catch (e) {
        if (active && initial) setError(e.message || 'Could not load order.');
      } finally {
        if (active && initial) setLoading(false);
      }
    };

    loadOrder(true);
    if (paidReturn) {
      interval = window.setInterval(() => {
        attempts += 1;
        if (attempts > 20) {
          window.clearInterval(interval);
          interval = null;
          return;
        }
        loadOrder();
      }, 2500);
    }

    return () => {
      active = false;
      if (interval) window.clearInterval(interval);
    };
  }, [id, paidReturn]);

  // Clear cart once we land on a confirmed/placed order
  useEffect(() => {
    if (!order) return;
    const isPaid = order.paymentStatus === 'paid' || order.paymentStatus === 'paid_demo';
    const isCod = order.paymentMethod === 'cod';
    const isWhatsApp = order.paymentMethod === 'whatsapp';
    const placed = params.get('placed') === '1';
    if (isPaid || ((isCod || isWhatsApp) && placed)) {
      clearCart();
      try { sessionStorage.removeItem('culturespace_pending_cart'); } catch {}
    }
  }, [order]); // eslint-disable-line

  const confirmDemo = async () => {
    setActing(true);
    try {
      const res = await fetch(`/api/orders/${id}/confirm-demo`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not confirm payment.');
      setOrder(data.order);
    } catch (e) {
      setError(e.message);
    } finally {
      setActing(false);
    }
  };

  const cancelDemo = async () => {
    setActing(true);
    try {
      const res = await fetch(`/api/orders/${id}/cancel`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not cancel order.');
      setOrder(data.order);
    } catch (e) {
      setError(e.message);
    } finally {
      setActing(false);
    }
  };

  if (loading) {
    return (
      <div className="section">
        <div className="container" style={{ textAlign: 'center', padding: '40px 0' }}>
          <p className="lead" style={{ margin: '0 auto' }}>Loading your order...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="section">
        <div className="container" style={{ textAlign: 'center', padding: '40px 0' }}>
          <p className="eyebrow eyebrow-center">Order</p>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>We couldn't find this order.</h1>
          <p className="lead" style={{ margin: '0 auto 28px' }}>{error || 'The order may have expired or the link is incorrect.'}</p>
          <Link to="/shop" className="btn btn-primary">Continue shopping</Link>
        </div>
      </div>
    );
  }

  const isPaid = order.paymentStatus === 'paid' || order.paymentStatus === 'paid_demo';
  const isCod = order.paymentMethod === 'cod';
  const isWhatsApp = order.paymentMethod === 'whatsapp';
  const isCancelled = order.status === 'cancelled';
  const isPendingDemo = isDemo && !isPaid && !isCancelled;

  const headline = isCancelled
    ? 'Payment cancelled'
    : isPaid
      ? 'Payment received'
      : isCod
        ? 'Order placed'
        : isWhatsApp
          ? 'Order sent to WhatsApp'
          : failed
            ? 'Payment failed'
            : 'Almost there';

  const sub =
    isCancelled
      ? 'This payment was cancelled. Your bag is safe — you can try again whenever you’re ready.'
      : isPaid
        ? 'Thank you for supporting Culture Space. Your order has been confirmed and we’ll be in touch with delivery updates.'
        : isCod
          ? 'Thank you for your order. You chose cash or card on delivery — please have your cash or card ready when your order arrives.'
          : isWhatsApp
            ? 'Your order details were prepared for WhatsApp. If WhatsApp opened, send the message to complete your order. If it didn’t open, email us or message us on WhatsApp and quote your reference.'
            : failed
              ? 'Yoco did not return a successful payment confirmation. If you see a charge on your account, contact us before trying again.'
              : isDemo
                ? 'This is a Yoco demo checkout (no real payment is taken in demo mode). Complete the demo payment below to see the full order flow.'
                : paidReturn && !isPaid
                  ? 'Yoco has returned you to Culture Space. We are checking for payment confirmation; this can take a moment. Please do not pay again while we verify.'
                  : 'Your order was created. If you completed payment, confirmation will reflect shortly.';

  return (
    <div className="order-success">
      <div className="container">
        <div className="order-success-card">
          <div className="success-icon" style={isCancelled || failed ? { background: '#FBEAE8', color: '#B83D2B' } : {}}>
            {isCancelled || failed ? (
              <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>
            ) : isPaid || isCod ? (
              <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
            )}
          </div>

          <p className="eyebrow">{isCod ? 'Cash or card on delivery' : isWhatsApp ? 'WhatsApp Order' : isDemo ? 'Yoco Demo Checkout' : 'Order Confirmation'}</p>
          <h1 className="display-lg">{headline}</h1>
          <p className="lead">{sub}</p>

          <div className="order-ref">
            Order reference: <strong>{order.ref}</strong>
          </div>

          {isPendingDemo && (
            <div style={{ background: '#FBF6EE', border: '1px solid #E8D9BE', padding: 24, borderRadius: 4, margin: '0 0 28px', textAlign: 'left' }}>
              <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8A5A12', marginBottom: 10 }}>Demo mode</p>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--ink-soft)', marginBottom: 18 }}>
                No Yoco secret key is configured on this environment, so this checkout is running in <strong>demo mode</strong>. In production, this button would be replaced by the real Yoco payment page.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button className="btn btn-primary" onClick={confirmDemo} disabled={acting}>
                  {acting ? 'Processing...' : `Simulate successful payment (${formatPrice(order.totals.total)})`}
                </button>
                <button className="btn btn-outline" onClick={cancelDemo} disabled={acting}>
                  Cancel payment
                </button>
              </div>
              <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 14, lineHeight: 1.7 }}>
                To enable real Yoco payments, set <code>YOCO_SECRET_KEY</code> in your environment (see <code>.env.example</code>).
              </p>
            </div>
          )}

          {failed && !isPaid && (
            <div style={{ marginBottom: 24 }}>
              <Link to="/checkout" className="btn btn-primary">Try again</Link>
            </div>
          )}

          <div className="order-detail-grid">
            <div className="order-detail-block">
              <h3>Customer</h3>
              <p>
                {order.customer.firstName} {order.customer.lastName}{'\n'}
                {order.customer.email}{'\n'}
                {order.customer.phone}
              </p>
            </div>
            <div className="order-detail-block">
              <h3>Delivery address</h3>
              <p>
                {order.delivery.address1}{'\n'}
                {order.delivery.address2 ? order.delivery.address2 + '\n' : ''}
                {order.delivery.city}, {order.delivery.province} {order.delivery.postalCode}{'\n'}
                {order.delivery.country}
              </p>
            </div>
            <div className="order-detail-block">
              <h3>Payment</h3>
              <p>
                {isCod ? 'Cash or card on delivery' : isWhatsApp ? 'WhatsApp (confirm with Culture Space)' : 'Yoco (Online payment)'}{'\n'}
                Status: <strong style={{ color: isPaid ? 'var(--moss)' : isCancelled ? 'var(--danger)' : 'var(--ink)' }}>
                  {isPaid ? 'Paid' : isCod ? 'Pay on delivery' : isWhatsApp ? 'Awaiting WhatsApp confirmation' : isCancelled ? 'Cancelled' : 'Pending'}
                </strong>
              </p>
            </div>
            <div className="order-detail-block">
              <h3>Order total</h3>
              <p>
                Subtotal: {formatPrice(order.totals.subtotal)}{'\n'}
                Delivery: {order.totals.delivery === 0 ? 'Free' : formatPrice(order.totals.delivery)}{'\n'}
                <strong style={{ color: 'var(--ink)' }}>Total: {formatPrice(order.totals.total)}</strong>
              </p>
            </div>
          </div>

          <div className="order-items-list">
            <h3>Items</h3>
            {order.items.map((item, idx) => (
              <div className="order-line" key={idx}>
                <span>{item.name} <span style={{ color: '#8A8278' }}>× {item.qty}</span> <span style={{ color: '#8A8278', fontSize: 12 }}>({item.size}{item.color && item.color !== 'Default' ? `, ${item.color}` : ''})</span></span>
                <strong>{formatPrice(item.lineTotal || item.price * item.qty)}</strong>
              </div>
            ))}
          </div>

          {isWhatsApp && (
            <div style={{ marginTop: 8, marginBottom: 8 }}>
              <a
                href={getWhatsAppOrderUrl({
                  items: order.items.map((i) => ({ name: i.name, qty: i.qty, price: i.price, size: i.size, color: i.color })),
                  subtotal: order.totals.subtotal,
                  delivery: order.totals.delivery,
                  total: order.totals.total,
                  customer: {
                    name: `${order.customer.firstName} ${order.customer.lastName}`,
                    phone: order.customer.phone,
                    email: order.customer.email,
                    address: `${order.delivery.address1}${order.delivery.address2 ? ', ' + order.delivery.address2 : ''}, ${order.delivery.city}, ${order.delivery.province} ${order.delivery.postalCode}`,
                  },
                  notes: order.delivery.notes || '',
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ background: '#2f7a4f', borderColor: '#2f7a4f' }}
              >
                Open WhatsApp to send order
              </a>
            </div>
          )}

          <div className="order-success-actions">
            <Link to="/shop" className="btn btn-primary">Continue shopping</Link>
            <Link to="/" className="btn btn-outline">Back to home</Link>
          </div>

          <p style={{ marginTop: 28, fontSize: 13, color: 'var(--ink-muted)', lineHeight: 1.8 }}>
            Questions about your order? Email us at <a href="mailto:hello@culturespace.co.za" style={{ color: 'var(--clay)', textDecoration: 'underline' }}>hello@culturespace.co.za</a> and quote your order reference.
          </p>
        </div>
      </div>
    </div>
  );
}
