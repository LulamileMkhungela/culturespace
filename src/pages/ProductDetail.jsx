import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById, getRelatedProducts, CULTURE_LABELS, ERA_LABELS, AUDIENCE_LABELS, getAudienceCategory } from '../data/products.js';
import { getProductSportType, getProductTeams, getProductYear } from '../data/catalog-facets.js';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { WHATSAPP_NUMBER, SITE } from '../config.js';
import { formatDate, formatPrice, DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from '../utils/format.js';
import { publicAssetUrl } from '../utils/public-asset.js';
import { getWhatsAppProductUrl } from '../utils/whatsapp.js';
import ProductCard from '../components/ProductCard.jsx';

function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`accordion ${open ? 'open' : ''}`}>
      <button className="accordion-trigger" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span>{title}</span>
        <span className="accordion-icon" aria-hidden="true">+</span>
      </button>
      {open && <div className="accordion-content">{children}</div>}
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const product = getProductById(id);
  const exactYear = product ? getProductYear(product) : null;
  const sportType = product ? getProductSportType(product) : null;
  const productTeams = product ? getProductTeams(product) : [];
  const { addItem } = useCart();
  const { toggle, isSaved } = useWishlist();
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState('');

  useEffect(() => {
    setActiveImage(0);
    setQty(1);
    setSizeError('');
    if (product) {
      setSize(product.sizes?.length === 1 ? product.sizes[0] : '');
      setColor(product.colors?.[0] || '');
    }
  }, [id]); // eslint-disable-line

  const related = useMemo(() => (product ? getRelatedProducts(product, 4) : []), [product]);

  if (!product) {
    return (
      <div className="section">
        <div className="container" style={{ textAlign: 'center', paddingTop: 40, paddingBottom: 40 }}>
          <p className="eyebrow eyebrow-center">Product not found</p>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>This piece isn't here.</h1>
          <p className="lead" style={{ margin: '0 auto 28px' }}>It may have been moved or is no longer available.</p>
          <Link to="/shop" className="btn btn-primary">Back to shop</Link>
        </div>
      </div>
    );
  }

  const needsSizeChoice = product.sizes && product.sizes.length > 1;
  const saved = isSaved(product.id);
  const isKids = (product.audience || '').startsWith('Kids');
  const sizeLabel = isKids ? 'Age / Size' : 'Size';

  const handleAdd = () => {
    if (needsSizeChoice && !size) {
      setSizeError(isKids ? 'Please select an age/size.' : 'Please select a size.');
      return;
    }
    setSizeError('');
    addItem(product, {
      size: size || product.sizes?.[0] || 'One Size',
      color: color || product.colors?.[0] || 'Default',
      qty,
    });
  };

  const whatsappEnabled = Boolean(WHATSAPP_NUMBER);
  const whatsappUrl = whatsappEnabled ? getWhatsAppProductUrl(product) : '';
  const isSourceOnRequest = !!product.sourceOnRequest;
  const stockVerified = Boolean(product.stockVerifiedAt && product.stockSourceUrl);
  const inquirySubject = encodeURIComponent(`Product enquiry: ${product.name}`);
  const inquiryBody = encodeURIComponent(`Hi Culture Space,\n\nPlease tell me more about this product listing: ${product.name} (product ID: ${product.id}). Please confirm current availability and any sourcing details before sale.\n\nThank you.`);
  const emailInquiryUrl = `mailto:${SITE.email}?subject=${inquirySubject}&body=${inquiryBody}`;
  const audienceFilter = (product.audience || '').startsWith('Kids') ? 'Kids' : product.audience;
  const audienceParams = new URLSearchParams({ audience: audienceFilter, culture: product.culture });
  const audienceCategory = getAudienceCategory('All', [audienceFilter]);
  if (audienceCategory !== 'All') audienceParams.set('category', audienceCategory);
  const audienceShopUrl = `/shop?${audienceParams.toString()}`;
  const brandParams = new URLSearchParams({ brand: product.brand || '' });
  if (exactYear) brandParams.set('year', exactYear);
  const brandShopUrl = `/shop?${brandParams.toString()}`;
  const sportParams = new URLSearchParams({ view: 'sport' });
  if (sportType) sportParams.set('sport', sportType);
  if (exactYear) sportParams.set('year', exactYear);
  const sportShopUrl = `/shop?${sportParams.toString()}`;

  return (
    <div className="pdp">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span className="breadcrumb-sep">/</span>
          <Link to="/shop">Shop</Link>
          <span className="breadcrumb-sep">/</span>
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>{product.category}</Link>
          <span className="breadcrumb-sep">/</span>
          <span style={{ color: 'var(--ink)' }}>{product.name}</span>
        </div>

        <div className="pdp-layout">
          <div className="pdp-gallery">
            <div className="pdp-main-image">
              {product.badge && (
                <span className={`product-card-badge ${product.badge === 'New' ? 'badge-clay' : ''}`} style={{ zIndex: 2 }}>
                  {product.badge}
                </span>
              )}
              <img src={publicAssetUrl(product.images?.[activeImage] || product.images?.[0])} alt={product.name} />
            </div>
            {product.images?.length > 1 && (
              <div className="pdp-thumbs">
                {product.images.map((img, i) => (
                  <button
                    key={img + i}
                    className={`pdp-thumb ${i === activeImage ? 'active' : ''}`}
                    onClick={() => setActiveImage(i)}
                    aria-label={`View image ${i + 1}`}
                    aria-pressed={i === activeImage}
                  >
                    <img src={publicAssetUrl(img)} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pdp-info">
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: 14 }}>
              <span className="pdp-culture" aria-label={`Catalogue browse tag: ${CULTURE_LABELS[product.culture] || product.culture}`} style={{ marginBottom: 0 }}>{CULTURE_LABELS[product.culture] || product.culture}</span>
              {product.era && (
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)', background: '#F0E8DB', padding: '6px 10px', borderRadius: 2 }}>
                  {ERA_LABELS[product.era] || product.era}
                </span>
              )}
              {product.audience && (
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#7A4A2E', background: '#F7EFE8', padding: '6px 10px', borderRadius: 2, border: '1px solid rgba(122,74,46,0.12)' }}>
                  For: {AUDIENCE_LABELS[product.audience] || product.audience}
                </span>
              )}
              {exactYear && (
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-soft)', background: '#F0E8DB', padding: '6px 10px', borderRadius: 2 }}>
                  {product.season ? `Season ${product.season}` : `${product.yearLabel || 'Year'} ${exactYear}`}
                </span>
              )}
            </div>
            <h1 className="pdp-title">{product.name}</h1>
            <div className="pdp-price-row">
              {product.sourceOnRequest ? (
                <span className="pdp-price" style={{ fontSize: 18 }}>Price &amp; availability on request</span>
              ) : (
                <>
                  <span className="pdp-price">{formatPrice(product.price)}</span>
                  {product.compareAtPrice && <span className="pdp-price-compare">{formatPrice(product.compareAtPrice)}</span>}
                </>
              )}
              <span className="pdp-stock" style={!stockVerified && product.inStock && !isSourceOnRequest ? { color: 'var(--ink-muted)' } : undefined}>
                {product.sourceOnRequest
                  ? 'Availability on request'
                  : !product.inStock
                    ? 'Out of stock'
                    : stockVerified
                      ? 'Retailer availability checked'
                      : 'Listed as available · confirm current stock'}
              </span>
            </div>
            {product.stockVerifiedAt && (
              <p style={{ fontSize: 12, color: 'var(--ink-muted)', margin: '8px 0 16px', lineHeight: 1.65 }}>
                Retailer size availability checked {formatDate(product.stockVerifiedAt)} at{' '}
                {product.stockSourceUrl ? (
                  <a href={product.stockSourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--clay)', textDecoration: 'underline', textUnderlineOffset: 2 }}>
                    {product.stockSourceName || 'the retailer'}
                  </a>
                ) : product.stockSourceName || 'the retailer'}. Only sizes marked available on that date are shown; stock may change.
              </p>
            )}

            <div className="pdp-meta-links">
              {product.brand && <Link to={brandShopUrl} className="pdp-meta-link"><strong>Brand archive:</strong> {product.brand}</Link>}
              <Link to={`/shop?culture=${encodeURIComponent(product.culture)}`} className="pdp-meta-link"><strong>Catalogue browse tag:</strong> {CULTURE_LABELS[product.culture] || product.culture}</Link>
              <Link to={`/shop?era=${encodeURIComponent(product.era)}`} className="pdp-meta-link"><strong>Period:</strong> {ERA_LABELS[product.era] || product.era}</Link>
              {exactYear && <Link to={`/shop?year=${encodeURIComponent(exactYear)}`} className="pdp-meta-link"><strong>{product.season ? 'Season' : product.yearLabel || 'Exact year'}:</strong> {product.season || exactYear}</Link>}
              <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="pdp-meta-link"><strong>Type:</strong> {product.category}</Link>
              <Link to={audienceShopUrl} className="pdp-meta-link"><strong>For:</strong> {AUDIENCE_LABELS[product.audience] || product.audience}</Link>
              {sportType && <Link to={sportShopUrl} className="pdp-meta-link"><strong>Sport / discipline:</strong> {sportType}</Link>}
              {productTeams.map((team) => {
                const teamParams = new URLSearchParams({ view: 'sport', team });
                if (sportType) teamParams.set('sport', sportType);
                if (exactYear) teamParams.set('year', exactYear);
                return <Link key={team} to={`/shop?${teamParams.toString()}`} className="pdp-meta-link"><strong>Team:</strong> {team}</Link>;
              })}
            </div>

            <p className="pdp-desc">{product.description}</p>

            <section className="pdp-culture-context" aria-labelledby="pdp-culture-context-title">
              <p className="pdp-context-kicker">Product information · editorial context</p>
              <h2 id="pdp-culture-context-title">What this listing tells you—and what it doesn’t.</h2>
              <dl className="pdp-context-facts">
                <div>
                  <dt>Catalogue browse tag</dt>
                  <dd>{CULTURE_LABELS[product.culture] || product.culture}</dd>
                </div>
                <div>
                  <dt>Editorial period tag</dt>
                  <dd>{ERA_LABELS[product.era] || product.era} <span>· A browse filter, not a manufacture date.</span></dd>
                </div>
                <div>
                  <dt>Brand listed</dt>
                  <dd>{product.brand || 'Not specified in this listing'}</dd>
                </div>
                <div>
                  <dt>Availability reference</dt>
                  <dd>
                    {product.stockSourceUrl ? (
                      <a href={product.stockSourceUrl} target="_blank" rel="noopener noreferrer">{product.stockSourceName || 'Open retailer listing'} ↗</a>
                    ) : 'No external retailer reference is attached to this listing.'}
                  </dd>
                </div>
              </dl>
              <p className="pdp-context-caveat">
                A catalogue browse tag is an editorial product filter—not a language-learning label or proof of community authorship, place of manufacture, authenticity or provenance. Maker and cultural-provenance details are not recorded here unless a product listing explicitly says otherwise. Live stock is retailer-verified only where a dated source is shown; other availability labels are catalogue listings and may not reflect current inventory. Confirm availability and origin before purchase if they matter to you.
              </p>
              <div className="pdp-context-links">
                <Link to="/discover#timeline">Explore source-linked history <span aria-hidden="true">↗</span></Link>
                <Link to="/discover#kasi-styles">Explore living styles <span aria-hidden="true">↗</span></Link>
                <Link to="/stories">Read the Journal <span aria-hidden="true">↗</span></Link>
              </div>
            </section>

            {product.sizes && product.sizes.length > 0 && (
              <div className="pdp-option">
                <div className="pdp-option-label">
                  <span>{sizeLabel} {size ? <span style={{ fontWeight: 400, color: 'var(--ink-muted)' }}>— {size}</span> : null}</span>
                  {needsSizeChoice && <span style={{ fontSize: 12 }}>{isKids ? 'Select an age/size' : 'Select a size'}</span>}
                </div>
                {isKids && (
                  <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 10, lineHeight: 1.6 }}>Kids sizes are by age (years). Pick the age range that fits best.</p>
                )}
                <div className="size-options">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`size-btn ${size === s ? 'active' : ''}`}
                      onClick={() => { setSize(s); setSizeError(''); }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {sizeError && <p style={{ color: 'var(--danger)', fontSize: 13, marginTop: 10 }}>{isKids ? 'Please select an age/size.' : sizeError}</p>}
              </div>
            )}

            {product.colors && product.colors.length > 0 && (
              <div className="pdp-option">
                <div className="pdp-option-label">
                  <span>Colour <span style={{ fontWeight: 400, color: 'var(--ink-muted)' }}>— {color}</span></span>
                </div>
                <div className="color-options">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`color-btn ${color === c ? 'active' : ''}`}
                      onClick={() => setColor(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isSourceOnRequest ? (
              <div style={{ marginBottom: 18 }}>
                <div style={{ background: '#FBF8F3', border: '1px solid rgba(26,22,18,0.1)', borderRadius: 2, padding: '14px 16px', marginBottom: 14, fontSize: 13, lineHeight: 1.75, color: 'var(--ink-soft)' }}>
                  <strong style={{ color: 'var(--ink)' }}>{product.sourceOnRequestTitle || 'Heritage archive / availability on request.'}</strong>{' '}
                  {product.sourceOnRequestNote || 'This listing is included for its connection to South African style history; it is not a confirmed in-stock offer. We will confirm sourcing, authenticity, price and delivery with you before any sale. Brand names are used for identification and remain the property of their respective owners.'}
                </div>
                {whatsappEnabled ? (
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ width: '100%' }}>
                    Enquire on WhatsApp
                  </a>
                ) : (
                  <a href={emailInquiryUrl} className="btn btn-primary" style={{ width: '100%' }}>
                    Enquire by email
                  </a>
                )}
              </div>
            ) : (
              <div className="pdp-qty-row">
                <div className="qty-control" aria-label="Quantity">
                  <button className="qty-btn" type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                  <span className="qty-value">{qty}</span>
                  <button className="qty-btn" type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(99, q + 1))}>+</button>
                </div>
                <button className="btn btn-primary" type="button" onClick={handleAdd} disabled={!product.inStock}>
                  {product.inStock ? 'Add to bag' : 'Out of stock'}
                </button>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, marginBottom: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => toggle(product.id)}
                aria-pressed={saved}
                style={{ flex: 1 }}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 7a5.5 5.5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9z" />
                </svg>
                {saved ? 'Saved for later' : 'Save for later'}
              </button>
              {whatsappEnabled ? (
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm" style={{ flex: 1, borderColor: '#2f7a4f', color: '#2f7a4f' }}>
                  {isSourceOnRequest ? 'Ask on WhatsApp' : 'Order on WhatsApp'}
                </a>
              ) : (
                <a href={emailInquiryUrl} className="btn btn-outline btn-sm" style={{ flex: 1 }}>
                  Ask by email
                </a>
              )}
            </div>

            <p style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 8, lineHeight: 1.7 }}>
              Payment methods are shown at checkout · Cash on delivery available · {whatsappEnabled ? 'WhatsApp orders welcome' : 'Email enquiries welcome'} · Free delivery over {formatPrice(FREE_DELIVERY_THRESHOLD)}
            </p>

            <div className="pdp-perks">
              <div className="pdp-perk">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 7h11v8H3zM14 10h4l3 3v2h-7v-5z"/><circle cx="8" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>
                <span><strong>Nationwide delivery.</strong> Flat rate R{DELIVERY_FEE}, free over R{FREE_DELIVERY_THRESHOLD.toLocaleString('en-ZA')}.</span>
              </div>
              <div className="pdp-perk">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="m9 12 2 2 4-5"/></svg>
                <span><strong>Payment options.</strong> Card payment is offered when Yoco is configured; cash on delivery is available. {whatsappEnabled ? 'WhatsApp orders are also welcome.' : 'Email us if you need help with a product enquiry.'}</span>
              </div>
              <div className="pdp-perk">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="m8 12 3 3 7-7"/></svg>
                <span><strong>Buy with context.</strong> Check the item’s design notes, listed brand, sourcing details and current availability before ordering.</span>
              </div>
            </div>

            <div className="pdp-accordions">
              <Accordion title="Product story (editorial)" defaultOpen={true}>
                <p>{product.story}</p>
                <p className="pdp-story-note">This is Culture Space’s editorial description of the design. It does not, by itself, verify the product’s maker, historical use or cultural provenance.</p>
              </Accordion>
              <Accordion title="Materials & Care">
                <p><strong>Materials:</strong> {product.materials}</p>
                <p style={{ marginTop: 10 }}><strong>Care:</strong> {product.care}</p>
              </Accordion>
              <Accordion title="Delivery & Returns">
                <p><strong>Delivery:</strong> Nationwide delivery across South Africa. Orders are processed within 1–2 working days. Standard delivery takes 2–5 working days depending on location. Delivery is R{DELIVERY_FEE}, or free on orders over R{FREE_DELIVERY_THRESHOLD.toLocaleString('en-ZA')}.</p>
                <p style={{ marginTop: 10 }}><strong>Cash on delivery:</strong> Available on eligible orders. Please have the correct amount ready when your order arrives.</p>
                {whatsappEnabled
                  ? <p style={{ marginTop: 10 }}><strong>WhatsApp orders:</strong> You can also place your order via WhatsApp and our team will confirm availability, payment and delivery.</p>
                  : <p style={{ marginTop: 10 }}><strong>Product enquiries:</strong> WhatsApp ordering is being set up; use the email enquiry link on this page and we’ll confirm availability, price and delivery details.</p>}
                <p style={{ marginTop: 10 }}><strong>Returns:</strong> If something isn't right, contact us within 7 days of delivery and we'll make a plan. Items must be unused and in original condition.</p>
              </Accordion>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="section" style={{ paddingBottom: 0 }}>
            <div className="container">
              <div className="section-heading-row">
                <div>
                  <p className="eyebrow">You may also like</p>
                  <h2 className="display-lg">More in this collection.</h2>
                </div>
                <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="link-arrow">View more</Link>
              </div>
              <div className="product-grid">
                {related.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
