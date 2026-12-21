import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_NUMBER } from '../config.js';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { formatPrice, FREE_DELIVERY_THRESHOLD } from '../utils/format.js';
import { publicAssetUrl } from '../utils/public-asset.js';

function IconClose() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
function IconTrash() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 7h14M9 7V5h6v2M8 7l1 12h6l1-12" />
    </svg>
  );
}
function IconBagEmpty() {
  return (
    <svg className="cart-empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8V6a6 6 0 1 1 12 0v2" />
      <path d="M3 8h18l-1 13H4L3 8z" />
    </svg>
  );
}

export default function CartDrawer() {
  const { items, count, subtotal, isCartOpen, closeCart, removeItem, updateQty } = useCart();
  const { toggle, isSaved } = useWishlist();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') closeCart(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isCartOpen, closeCart]);

  const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <>
      <div className={`cart-drawer-overlay ${isCartOpen ? 'open' : ''}`} onClick={closeCart} aria-hidden="true" />
      <aside className={`cart-drawer ${isCartOpen ? 'open' : ''}`} aria-label="Shopping cart" aria-hidden={!isCartOpen}>
        <div className="cart-drawer-header">
          <h2>
            Your Bag <span className="cart-drawer-count">({count})</span>
          </h2>
          <button className="cart-drawer-close" onClick={closeCart} aria-label="Close cart">
            <IconClose />
          </button>
        </div>

        <div className="cart-drawer-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <IconBagEmpty />
              <h3>Your bag is empty</h3>
              <p>Discover heritage pieces made to carry your culture forward.</p>
              <Link to="/shop" className="btn btn-primary" onClick={closeCart}>Start shopping</Link>
            </div>
          ) : (
            <>
              <div style={{ padding: '18px 0 8px' }}>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 10, lineHeight: 1.7 }}>
                  {remaining > 0
                    ? <>You're <strong style={{ color: 'var(--ink)' }}>{formatPrice(remaining)}</strong> away from free delivery.</>
                    : <><strong style={{ color: 'var(--moss)' }}>You qualify for free delivery.</strong> Your order ships on us.</>}
                </div>
                <div style={{ height: 4, background: '#E6DDD0', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ width: `${progress}%`, height: '100%', background: remaining > 0 ? 'var(--clay)' : 'var(--moss)', transition: 'width 300ms ease' }} />
                </div>
              </div>

              {items.map((item) => (
                <div className="cart-line" key={item.key}>
                  <Link to={`/product/${item.productId}`} onClick={closeCart}>
                    <img className="cart-line-img" src={publicAssetUrl(item.image)} alt={item.name} loading="lazy" />
                  </Link>
                  <div className="cart-line-info">
                    <div className="cart-line-top">
                      <div>
                        <Link to={`/product/${item.productId}`} className="cart-line-name" onClick={closeCart}>
                          {item.name}
                        </Link>
                        <div className="cart-line-meta">
                          {item.size}{item.color && item.color !== 'Default' ? ` / ${item.color}` : ''}
                        </div>
                      </div>
                      <button className="cart-line-remove" aria-label={`Remove ${item.name}`} onClick={() => removeItem(item.key)}>
                        <IconTrash />
                      </button>
                    </div>
                    <div className="cart-line-bottom">
                      <div className="qty-control">
                        <button className="qty-btn" aria-label="Decrease quantity" onClick={() => updateQty(item.key, item.qty - 1)}>−</button>
                        <span className="qty-value">{item.qty}</span>
                        <button className="qty-btn" aria-label="Increase quantity" onClick={() => updateQty(item.key, item.qty + 1)}>+</button>
                      </div>
                      <span className="cart-line-price">{formatPrice(item.price * item.qty)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => { if (!isSaved(item.productId)) toggle(item.productId); removeItem(item.key); }}
                      style={{ marginTop: 10, fontSize: 12, color: 'var(--ink-muted)', textDecoration: 'underline', textUnderlineOffset: 3, background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', width: 'fit-content' }}
                    >
                      Save for later
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-drawer-row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="cart-drawer-row total">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <p className="cart-drawer-note">
              Delivery &amp; taxes calculated at checkout. Choose from the payment methods available there.
              {WHATSAPP_NUMBER ? ' WhatsApp orders are also available.' : ''}
            </p>
            <div className="cart-drawer-actions">
              <Link to="/checkout" className="btn btn-primary btn-block" onClick={closeCart}>Checkout</Link>
              <Link to="/cart" className="btn btn-outline btn-block" onClick={closeCart}>View bag</Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
