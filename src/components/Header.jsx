import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import BrandMark from './BrandMark.jsx';

const NAV_LINKS = [
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'Our Story' },
  { to: '/stories', label: 'Stories' },
  { to: '/contact', label: 'Contact' },
];

function IconSearch() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}
function IconBag() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8V6a6 6 0 1 1 12 0v2" />
      <path d="M3 8h18l-1 13H4L3 8z" />
    </svg>
  );
}
function IconHeart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 7a5.5 5.5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9z" />
    </svg>
  );
}
function IconMenu() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
function IconClose() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export default function Header() {
  const { count, toggleCart } = useCart();
  const { count: wishCount } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  const submitSearch = (e) => {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    navigate(`/shop?q=${encodeURIComponent(term)}`);
    setSearchOpen(false);
    setQ('');
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          className="icon-btn mobile-menu-toggle"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => { setMobileOpen((v) => !v); setSearchOpen(false); }}
        >
          {mobileOpen ? <IconClose /> : <IconMenu />}
        </button>

        <Link to="/" className="brand" aria-label="Culture Space home">
          <BrandMark className="brand-mark" />
          <span className="brand-name">
            <span className="brand-name-main">Culture Space</span>
            <span className="brand-name-sub">South African Heritage</span>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn"
            aria-label="Search"
            aria-expanded={searchOpen}
            onClick={() => { setSearchOpen((v) => !v); setMobileOpen(false); }}
          >
            <IconSearch />
          </button>
          <Link className="icon-btn" to="/saved" aria-label={`Saved items, ${wishCount} items`}>
            <IconHeart />
            {wishCount > 0 && <span className="cart-badge">{wishCount}</span>}
          </Link>
          <button className="icon-btn" aria-label={`Open cart, ${count} items`} onClick={toggleCart}>
            <IconBag />
            {count > 0 && <span className="cart-badge">{count}</span>}
          </button>
        </div>
      </div>

      <div className={`search-overlay ${searchOpen ? 'open' : ''}`}>
        <form className="search-form" onSubmit={submitSearch} role="search">
          <input
            className="search-input"
            type="search"
            placeholder="Search for products, culture, stories..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search the site"
            autoFocus={searchOpen}
          />
          <button type="submit" className="btn btn-primary btn-sm">Search</button>
        </form>
        <div className="search-suggestions">
          <span>Popular:</span>
          <button type="button" onClick={() => { navigate('/shop?culture=Culture+Space'); setSearchOpen(false); }}>Culture Space</button>
          <button type="button" onClick={() => { navigate('/shop?culture=Zulu'); setSearchOpen(false); }}>Zulu</button>
          <button type="button" onClick={() => { navigate('/shop?era=1990s'); setSearchOpen(false); }}>1990s</button>
          <button type="button" onClick={() => { navigate('/shop?era=1980s'); setSearchOpen(false); }}>1980s</button>
          <button type="button" onClick={() => { navigate('/shop?category=Clothing&audience=Women'); setSearchOpen(false); }}>Women</button>
          <button type="button" onClick={() => { navigate('/shop?category=Clothing&audience=Kids'); setSearchOpen(false); }}>Kids</button>
        </div>
      </div>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {NAV_LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} onClick={() => setMobileOpen(false)}>
            {l.label}
          </NavLink>
        ))}
        <NavLink to="/saved" onClick={() => setMobileOpen(false)}>Saved Items {wishCount > 0 ? `(${wishCount})` : ''}</NavLink>
        <Link to="/shop" className="btn btn-primary btn-sm mobile-nav-cta" onClick={() => setMobileOpen(false)}>
          Shop the collection
        </Link>
      </div>
      <div className="pattern-bar pattern-bar-thin" aria-hidden="true" />
    </header>
  );
}
