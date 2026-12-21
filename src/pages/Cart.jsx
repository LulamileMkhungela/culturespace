import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { WHATSAPP_NUMBER, SITE } from '../config.js';
import { formatPrice, DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from '../utils/format.js';
import { publicAssetUrl } from '../utils/public-asset.js';
import { getWhatsAppOrderUrl } from '../utils/whatsapp.js';

export default function CartPage() {
  const { items, subtotal, updateQty, removeItem } = useCart();
  const { toggle, isSaved } = useWishlist();
  const delivery = subtotal === 0 ? 0 : (subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE);
  const total = subtotal + delivery;
  const remaining = FREE_DELIVERY_THRESHOLD - subtotal;

  const whatsappUrl = WHATSAPP_NUMBER ? getWhatsAppOrderUrl({ items, subtotal, delivery, total }) : '';
  const emailBody = [
    'Hi Culture Space,',
    '',
    'I have a question about this bag:',
    ...items.map((item, index) => `${index + 1}. ${item.name}${item.size ? ` (${item.size}${item.color && item.color !== 'Default' ? ` / ${item.color}` : ''})` : ''} × ${item.qty} — ${formatPrice(item.price * item.qty)}`),
    '',
    `Subtotal: ${formatPrice(subtotal)}`,
    `Delivery: ${delivery === 0 ? 'Free' : formatPrice(delivery)}`,
    `Total: ${formatPrice(total)}`,
    '',
    'Please let me know about availability and delivery.',
  ].join('\n');
  const emailOrderUrl = `mailto:${SITE.email}?subject=${encodeURIComponent('Culture Space bag enquiry')}&body=${encodeURIComponent(emailBody)}`;

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Your Bag</span>
          </div>
          <p className="eyebrow">Shopping Bag</p>
          <h1 className="display-lg">Your bag</h1>
        </div>
      </div>

      <div className="container">
        <div className="cart-page">
          {items.length === 0 ? (
            <div className="cart-empty" style={{ padding: '60px 0 20px' }}>
              <h3>Your bag is empty</h3>
              <p>Culture is calling. Find something that speaks to your roots.</p>
              <Link to="/shop" className="btn btn-primary">Shop the collection</Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div>
                <div className="cart-table-header">
                  <span>Product</span>
                  <span>Details</span>
                  <span>Quantity</span>
                  <span style={{ textAlign: 'right' }}>Total</span>
                </div>

                {items.map((item) => (
                  <div className="cart-page-row" key={item.key}>
                    <Link to={`/product/${item.productId}`}>
                      <img className="cart-page-img" src={publicAssetUrl(item.image)} alt={item.name} loading="lazy" />
                    </Link>
                    <div>
                      <Link to={`/product/${item.productId}`} className="cart-page-name">{item.name}</Link>
                      <div className="cart-page-meta">
                        {item.size}{item.color && item.color !== 'Default' ? ` / ${item.color}` : ''}
                      </div>
                      <div className="cart-page-meta" style={{ marginBottom: 10 }}>{formatPrice(item.price)}</div>
                      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                        <button className="cart-page-remove" onClick={() => removeItem(item.key)}>Remove</button>
                        <button className="cart-page-remove" onClick={() => { if (!isSaved(item.productId)) toggle(item.productId); removeItem(item.key); }}>Save for later</button>
                      </div>
                    </div>
                    <div>
                      <div className="qty-control" style={{ width: 'fit-content' }}>
                        <button className="qty-btn" aria-label="Decrease quantity" onClick={() => updateQty(item.key, item.qty - 1)}>−</button>
                        <span className="qty-value">{item.qty}</span>
                        <button className="qty-btn" aria-label="Increase quantity" onClick={() => updateQty(item.key, item.qty + 1)}>+</button>
                      </div>
                    </div>
                    <div className="cart-page-total">{formatPrice(item.price * item.qty)}</div>
                  </div>
                ))}

                <div style={{ marginTop: 28 }}>
                  <Link to="/shop" className="link-arrow">Continue shopping</Link>
                </div>
              </div>

              <div className="order-summary">
                <h2>Order summary</h2>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="summary-row">
                  <span>Delivery</span>
                  <span>{delivery === 0 ? <span style={{ color: 'var(--moss)' }}>Free</span> : formatPrice(delivery)}</span>
                </div>
                {remaining > 0 && (
                  <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 10, lineHeight: 1.7 }}>
                    Add {formatPrice(remaining)} more for free delivery.
                  </p>
                )}
                <div className="summary-row total">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <p className="summary-note">
                  Choose an available payment method at checkout. Cash on delivery is available. Stock shown in listings is not live inventory and may need confirmation before fulfilment.
                  {WHATSAPP_NUMBER ? ' WhatsApp orders are also available.' : ' Need help? Email us about your bag.'}
                </p>
                <Link to="/checkout" className="btn btn-primary btn-block">Proceed to checkout</Link>
                {WHATSAPP_NUMBER ? (
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-block" style={{ marginTop: 10, borderColor: '#2f7a4f', color: '#2f7a4f' }}>
                    Order via WhatsApp
                  </a>
                ) : (
                  <a href={emailOrderUrl} className="btn btn-outline btn-block" style={{ marginTop: 10 }}>
                    Email about this bag
                  </a>
                )}
                <div className="summary-trust">
                  <div className="summary-trust-item">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="m9 12 2 2 4-5"/></svg>
                    <span>Payment options are confirmed at checkout.</span>
                  </div>
                  <div className="summary-trust-item">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>
                    <span>Cash on delivery available.</span>
                  </div>
                  {WHATSAPP_NUMBER && (
                    <div className="summary-trust-item">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M17.5 14.3c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6 0-.2-.7-1.7-1-2.4-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.1 3.1 1.3 3.3c.2.2 2.2 3.4 5.4 4.7.8.3 1.4.5 1.8.7.8.2 1.5.2 2 .1.6-.1 1.8-.7 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.4zM12.1 21h-.1c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-3.9 1 1-3.8-.2-.4A9 9 0 1 1 12.1 21zm7.7-16.6A10.8 10.8 0 0 0 12.2 1C6.2 1 1.3 5.9 1.3 11.9c0 1.9.5 3.8 1.5 5.5L1.2 23l5.8-1.5a10.9 10.9 0 0 0 5.1 1.3h.1c6 0 10.9-4.9 10.9-10.9 0-2.9-1.1-5.6-3.2-7.7z"/></svg>
                      <span>Order on WhatsApp for quick personal assistance.</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
