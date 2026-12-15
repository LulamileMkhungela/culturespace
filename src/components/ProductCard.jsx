import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { formatPrice } from '../utils/format.js';
import { CULTURE_LABELS, ERA_LABELS } from '../data/products.js';

function cultureShort(c) {
  if (c === 'Culture Space') return 'Culture Space';
  if (c === 'Landmarks') return 'SA Landmarks';
  return c || '';
}

function audienceLabel(a) {
  if (!a || a === 'Unisex') return 'Unisex';
  if (a === 'Kids (Boys)') return 'Kids · Boys';
  if (a === 'Kids (Girls)') return 'Kids · Girls';
  if (a === 'Kids (Unisex)') return 'Kids';
  return a;
}

function eraShort(e) {
  const map = {
    'Traditional / Heritage': 'Traditional / Heritage',
    '1950s': '1950s',
    '1960s': '1960s',
    '1970s': '1970s',
    '1980s': '1980s',
    '1990s': '1990s',
    '2000s': '2000s',
    '2010s-Now': '2010s-Now',
  };
  return map[e] || e || '';
}

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { toggle, isSaved } = useWishlist();
  const navigate = useNavigate();
  if (!product) return null;

  const saved = isSaved(product.id);

  const onQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.sourceOnRequest) {
      navigate(`/product/${product.id}`);
      return;
    }
    const hasRealChoice =
      (product.sizes && product.sizes.length > 1) ||
      (product.colors && product.colors.length > 1);
    if (hasRealChoice) {
      navigate(`/product/${product.id}`);
      return;
    }
    addItem(product, {
      size: product.sizes?.[0] || 'One Size',
      color: product.colors?.[0] || 'Default',
      qty: 1,
    });
  };

  const onToggleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product.id);
  };

  const badgeClass =
    product.badge === 'New'
      ? 'product-card-badge badge-clay'
      : product.badge === 'Limited' || product.badge === 'Handcrafted'
      ? 'product-card-badge badge-dark'
      : 'product-card-badge';

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-card-media" aria-label={`View ${product.name}`}>
        {product.badge && <span className={badgeClass}>{product.badge}</span>}
        <button
          className={`product-card-wish ${saved ? 'saved' : ''}`}
          onClick={onToggleSave}
          aria-label={saved ? `Remove ${product.name} from saved items` : `Save ${product.name} for later`}
          aria-pressed={saved}
          type="button"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 7a5.5 5.5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9z" />
          </svg>
        </button>
        <img src={product.images?.[0]} alt={product.name} loading="lazy" />
      </Link>
      <div className="product-card-body">
        <div className="product-card-meta">
          <span className="product-card-culture">{cultureShort(product.culture)}</span>
          <span>{product.category}</span>
        </div>
        <h3 className="product-card-name">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="product-card-tags">
          <span className="product-card-tag">{audienceLabel(product.audience)}</span>
          {product.era && <span className="product-card-tag subtle">{eraShort(product.era)}</span>}
        </div>
        <div className="product-card-price">
          <span className="price-current">{formatPrice(product.price)}</span>
          {product.compareAtPrice ? (
            <span className="price-compare">{formatPrice(product.compareAtPrice)}</span>
          ) : null}
        </div>
        {product.sizes && product.sizes.length > 1 && (
          <p className="product-card-sizes">
            {(product.audience || '').startsWith('Kids') ? 'Ages' : 'Sizes'}: {product.sizes[0]} – {product.sizes[product.sizes.length - 1]}
          </p>
        )}
        <div className="product-card-actions">
          <button className="btn-quick-add" onClick={onQuickAdd}>
            {product.sourceOnRequest
              ? 'View / Enquire'
              : ((product.sizes && product.sizes.length > 1) || (product.colors && product.colors.length > 1))
                ? 'Select options'
                : 'Quick add'}
          </button>
        </div>
      </div>
    </article>
  );
}
