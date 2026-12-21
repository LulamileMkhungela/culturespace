import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { WHATSAPP_NUMBER } from '../config.js';
import { formatPrice, DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from '../utils/format.js';
import { publicAssetUrl } from '../utils/public-asset.js';
import { getWhatsAppOrderUrl } from '../utils/whatsapp.js';

const PROVINCES = [
  'Eastern Cape','Free State','Gauteng','KwaZulu-Natal','Limpopo','Mpumalanga','Northern Cape','North West','Western Cape'
];

function emptyForm() {
  return {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address1: '',
    address2: '',
    city: '',
    province: 'Gauteng',
    postalCode: '',
    notes: '',
  };
}

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [checkoutConfig, setCheckoutConfig] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/checkout/config', { cache: 'no-store' })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || 'Could not load payment options.');
        if (active) setCheckoutConfig(data);
      })
      .catch(() => {
        if (active) setCheckoutConfig({ yocoMode: 'unavailable', whatsappEnabled: false });
      });
    return () => { active = false; };
  }, []);

  const yocoMode = checkoutConfig?.yocoMode || 'loading';
  const yocoAvailable = yocoMode === 'live' || yocoMode === 'demo';
  const whatsappEnabled = Boolean(WHATSAPP_NUMBER && checkoutConfig?.whatsappEnabled);
  const delivery = subtotal === 0 ? 0 : (subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE);
  const total = subtotal + delivery;

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const required = ['firstName','lastName','email','phone','address1','city','province','postalCode'];
    for (const k of required) {
      if (!String(form[k]).trim()) return 'Please fill in all required delivery and contact details.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Please enter a valid email address.';
    if (form.phone.trim().length < 7) return 'Please enter a valid phone number.';
    return '';
  };

  const buildPayload = () => ({
    customer: {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    },
    delivery: {
      address1: form.address1.trim(),
      address2: form.address2.trim(),
      city: form.city.trim(),
      province: form.province,
      postalCode: form.postalCode.trim(),
      notes: form.notes.trim(),
      country: 'South Africa',
    },
    items: items.map((i) => ({
      productId: i.productId,
      name: i.name,
      price: i.price,
      qty: i.qty,
      size: i.size,
      color: i.color,
      image: i.image,
    })),
    totals: { subtotal, delivery, total, currency: 'ZAR' },
    paymentMethod,
  });

  const placeOrder = async (e) => {
    e.preventDefault();
    setError('');
    if (items.length === 0) {
      setError('Your bag is empty.');
      return;
    }
    const v = validate();
    if (v) { setError(v); return; }
    if (paymentMethod === 'yoco' && !yocoAvailable) {
      setError('Online card payments are not available here. Please choose cash or card on delivery.');
      return;
    }
    if (paymentMethod === 'whatsapp' && !whatsappEnabled) {
      setError('WhatsApp ordering is not configured here. Please choose cash on delivery or contact us by email.');
      return;
    }
    setSubmitting(true);
    let whatsappTab = null;
    if (paymentMethod === 'whatsapp') {
      // Reserve the tab during the click gesture so popup blockers don't swallow the later redirect.
      whatsappTab = window.open('about:blank', '_blank');
      if (whatsappTab) whatsappTab.opener = null;
    }
    try {
      if (paymentMethod === 'cod') {
        const res = await fetch('/api/orders/cod', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(buildPayload()),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Could not place your order.');
        clearCart();
        navigate(`/order/${data.order.id}?placed=1`);
        return;
      }

      if (paymentMethod === 'whatsapp') {
        const res = await fetch('/api/orders/whatsapp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(buildPayload()),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Could not create your WhatsApp order.');

        const waUrl = getWhatsAppOrderUrl({
          items,
          subtotal,
          delivery,
          total,
          notes: form.notes.trim(),
          customer: {
            name: `${form.firstName.trim()} ${form.lastName.trim()}`,
            phone: form.phone.trim(),
            email: form.email.trim(),
            address: `${form.address1.trim()}${form.address2.trim() ? ', ' + form.address2.trim() : ''}, ${form.city.trim()}, ${form.province}, ${form.postalCode.trim()}`,
          },
        });

        clearCart();
        // Send the reserved tab to WhatsApp; the order page keeps a manual link as a fallback.
        if (whatsappTab) whatsappTab.location.href = waUrl;
        navigate(`/order/${data.order.id}?placed=1&whatsapp=1`);
        return;
      }

      // Yoco flow
      const res = await fetch('/api/checkout/yoco', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload()),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not start the Yoco payment.');

      try {
        sessionStorage.setItem('culturespace_pending_order', data.orderId);
        sessionStorage.setItem('culturespace_pending_cart', JSON.stringify(items));
      } catch {}
      window.location.href = data.redirectUrl;
    } catch (err) {
      if (whatsappTab && !whatsappTab.closed) whatsappTab.close();
      setError(err.message || 'Something went wrong. Please try again.');
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="section">
        <div className="container" style={{ textAlign: 'center', padding: '40px 0 20px' }}>
          <p className="eyebrow eyebrow-center">Checkout</p>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>Your bag is empty.</h1>
          <p className="lead" style={{ margin: '0 auto 28px' }}>Add a few heritage pieces before checking out.</p>
          <Link to="/shop" className="btn btn-primary">Shop the collection</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <Link to="/cart">Bag</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Checkout</span>
          </div>
          <p className="eyebrow">Secure Checkout</p>
          <h1 className="display-lg">Checkout</h1>
        </div>
      </div>

      <div className="container">
        <form className="checkout-layout" onSubmit={placeOrder}>
          <div>
            <div className="checkout-section">
              <h2 className="checkout-section-title">Contact details</h2>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="firstName">First name *</label>
                  <input id="firstName" name="firstName" value={form.firstName} onChange={onChange} autoComplete="given-name" required />
                </div>
                <div className="form-field">
                  <label htmlFor="lastName">Last name *</label>
                  <input id="lastName" name="lastName" value={form.lastName} onChange={onChange} autoComplete="family-name" required />
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email address *</label>
                  <input id="email" name="email" type="email" value={form.email} onChange={onChange} autoComplete="email" required />
                </div>
                <div className="form-field">
                  <label htmlFor="phone">Phone number *</label>
                  <input id="phone" name="phone" type="tel" value={form.phone} onChange={onChange} autoComplete="tel" placeholder="e.g. 081 234 5678" required />
                </div>
              </div>
            </div>

            <div className="checkout-section">
              <h2 className="checkout-section-title">Delivery address</h2>
              <p style={{ fontSize: 14, color: 'var(--ink-muted)', marginBottom: 20, lineHeight: 1.7 }}>
                We deliver nationwide across South Africa.
              </p>
              <div className="form-grid">
                <div className="form-field full">
                  <label htmlFor="address1">Street address *</label>
                  <input id="address1" name="address1" value={form.address1} onChange={onChange} autoComplete="street-address" placeholder="House number and street name" required />
                </div>
                <div className="form-field full">
                  <label htmlFor="address2">Apartment, suite, etc. <span className="optional">(optional)</span></label>
                  <input id="address2" name="address2" value={form.address2} onChange={onChange} autoComplete="address-line2" />
                </div>
                <div className="form-field">
                  <label htmlFor="city">City / Town *</label>
                  <input id="city" name="city" value={form.city} onChange={onChange} autoComplete="address-level2" required />
                </div>
                <div className="form-field">
                  <label htmlFor="province">Province *</label>
                  <select id="province" name="province" value={form.province} onChange={onChange} autoComplete="address-level1">
                    {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="postalCode">Postal code *</label>
                  <input id="postalCode" name="postalCode" value={form.postalCode} onChange={onChange} autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} placeholder="e.g. 2000" required />
                </div>
                <div className="form-field">
                  <label htmlFor="notes">Order note <span className="optional">(optional)</span></label>
                  <input id="notes" name="notes" value={form.notes} onChange={onChange} placeholder="Delivery instructions, gift note, etc." />
                </div>
              </div>
            </div>

            <div className="checkout-section">
              <h2 className="checkout-section-title">Payment method</h2>
              <p style={{ fontSize: 14, color: 'var(--ink-muted)', marginBottom: 16, lineHeight: 1.7 }}>
                Choose <strong>cash or card on delivery</strong>.{' '}
                {yocoMode === 'live' && <>Online card payment is available through Yoco.{' '}</>}
                {yocoMode === 'demo' && <>Card checkout is in demo mode here; no real payment will be taken.{' '}</>}
                {yocoMode === 'loading' && <>Checking whether online card payment is available.{' '}</>}
                {yocoMode === 'unavailable' && <>Online card payment is not configured on this site right now.{' '}</>}
                {whatsappEnabled
                  ? 'You can also complete your order on WhatsApp.'
                  : 'WhatsApp ordering is being set up; please use email or Instagram for enquiries.'}
              </p>
              <div className="payment-options">
                <label className={`payment-option ${paymentMethod === 'yoco' ? 'selected' : ''} ${!yocoAvailable ? 'disabled' : ''}`} aria-disabled={!yocoAvailable}>
                  <input type="radio" name="paymentMethod" value="yoco" checked={paymentMethod === 'yoco'} disabled={!yocoAvailable} onChange={() => yocoAvailable && setPaymentMethod('yoco')} style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }} />
                  <span className="payment-radio" aria-hidden="true" />
                  <div className="payment-option-body">
                    <div className="payment-option-title">
                      {yocoMode === 'demo' ? 'Yoco demo checkout' : 'Card payment (Yoco)'}
                      <span className="payment-tag">{yocoMode === 'live' ? 'Secure' : yocoMode === 'demo' ? 'Demo only' : yocoMode === 'loading' ? 'Checking' : 'Unavailable'}</span>
                    </div>
                    <div className="payment-option-desc">
                      {yocoMode === 'live'
                        ? "Pay securely by card through Yoco. You'll be redirected to complete your payment."
                        : yocoMode === 'demo'
                          ? 'This preview demonstrates the checkout flow only. No real payment is taken.'
                          : yocoMode === 'loading'
                            ? 'Checking the payment setup for this site.'
                            : 'Online card payments are unavailable here. Choose cash or card on delivery instead.'}
                    </div>
                  </div>
                </label>

                <label className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                  <input type="radio" name="paymentMethod" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }} />
                  <span className="payment-radio" aria-hidden="true" />
                  <div className="payment-option-body">
                    <div className="payment-option-title">
                      Cash or card on delivery
                      <span className="payment-tag">Pay on arrival</span>
                    </div>
                    <div className="payment-option-desc">
                      Pay with cash or card when your order is delivered. Please have the correct amount ready if paying with cash.
                    </div>
                  </div>
                </label>

                {whatsappEnabled ? (
                  <label className={`payment-option ${paymentMethod === 'whatsapp' ? 'selected' : ''}`}>
                    <input type="radio" name="paymentMethod" value="whatsapp" checked={paymentMethod === 'whatsapp'} onChange={() => setPaymentMethod('whatsapp')} style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }} />
                    <span className="payment-radio" aria-hidden="true" />
                    <div className="payment-option-body">
                      <div className="payment-option-title">
                        Complete order on WhatsApp
                        <span className="payment-tag" style={{ background: '#EAF5EE', color: '#2f7a4f' }}>Quick</span>
                      </div>
                      <div className="payment-option-desc">
                        Send your order directly to Culture Space on WhatsApp. We'll confirm availability, payment and delivery with you personally.
                      </div>
                    </div>
                  </label>
                ) : (
                  <p style={{ fontSize: 13, color: 'var(--ink-muted)', lineHeight: 1.7, margin: 0 }}>
                    WhatsApp ordering is not configured here yet. For help, <Link to="/contact">contact Culture Space</Link> by email or Instagram.
                  </p>
                )}
              </div>
              <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 16, lineHeight: 1.7 }}>
                By placing your order you agree to our delivery and returns terms. Catalogue stock is not live inventory; Culture Space must confirm availability and delivery before fulfilment.
              </p>
              {error && <p className="form-error" role="alert">{error}</p>}
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting} style={{ minWidth: 260 }}>
              {submitting
                ? 'Processing...'
                : paymentMethod === 'cod'
                  ? `Place order (${formatPrice(total)})`
                : paymentMethod === 'whatsapp'
                  ? `Complete on WhatsApp (${formatPrice(total)})`
                  : yocoMode === 'demo'
                    ? `Continue demo checkout (${formatPrice(total)})`
                    : `Pay with Yoco (${formatPrice(total)})`}
            </button>
            <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 14, lineHeight: 1.7 }}>
              {paymentMethod === 'yoco'
                ? yocoMode === 'demo'
                  ? 'Demo mode only: no real payment will be taken.'
                  : 'You will be redirected to Yoco to complete your payment securely.'
                : paymentMethod === 'whatsapp'
                  ? 'WhatsApp will open with your order details pre-filled. Send the message to complete your order.'
                  : 'You will pay the courier when your order is delivered.'}
            </p>
          </div>

          <div>
            <div className="checkout-review">
              <h2>In your bag</h2>
              <div className="review-items">
                {items.map((item) => (
                  <div className="review-item" key={item.key}>
                    <img src={publicAssetUrl(item.image)} alt={item.name} loading="lazy" />
                    <div>
                      <div className="review-item-name">{item.name}</div>
                      <div className="review-item-meta">
                        {item.size}{item.color && item.color !== 'Default' ? ` / ${item.color}` : ''} · Qty {item.qty}
                      </div>
                    </div>
                    <div className="review-item-price">{formatPrice(item.price * item.qty)}</div>
                  </div>
                ))}
              </div>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery</span>
                <span>{delivery === 0 ? <span style={{ color: 'var(--moss)' }}>Free</span> : formatPrice(delivery)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <p className="secure-note">
                🔒 {yocoMode === 'live'
                  ? 'Online card payments are handled by Yoco.'
                  : yocoMode === 'demo'
                    ? 'This environment uses a Yoco demo flow; no real card payment is taken.'
                    : 'Online card payments are not configured on this site.'}{' '}
                {whatsappEnabled
                  ? 'WhatsApp orders are confirmed directly with Culture Space.'
                  : 'For questions, contact Culture Space by email or Instagram.'}
              </p>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
