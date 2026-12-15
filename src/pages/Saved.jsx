import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function Saved() {
  const { items, clear, count } = useWishlist();

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Saved Items</span>
          </div>
          <p className="eyebrow">Your Wishlist</p>
          <h1 className="display-lg">Saved for later</h1>
          <p className="lead">Keep the pieces you love close. Come back when you're ready.</p>
        </div>
      </div>

      <div className="container">
        <div style={{ padding: '40px 0 80px' }}>
          {items.length === 0 ? (
            <div className="cart-empty" style={{ padding: '60px 0 20px' }}>
              <h3>No saved items yet</h3>
              <p>Tap the heart on any product to save it here for later.</p>
              <Link to="/shop" className="btn btn-primary">Explore the shop</Link>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 28, flexWrap: 'wrap' }}>
                <p style={{ color: 'var(--ink-muted)', fontSize: 14 }}>{count} {count === 1 ? 'item' : 'items'} saved</p>
                <button className="filter-clear" onClick={clear} style={{ marginTop: 0 }}>Clear saved items</button>
              </div>
              <div className="product-grid">
                {items.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
