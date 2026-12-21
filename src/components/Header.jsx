import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import BrandMark from './BrandMark.jsx';

const NAV_LINKS = [
  { to: '/shop', label: 'Shop' },
  { to: '/discover', label: 'Discover', clarifier: 'Heritage & activities' },
  { to: '/tv', label: 'Watch' },
  { to: '/learn', label: 'Learn', clarifier: 'Languages' },
  { to: '/stories', label: 'Journal' },
  { to: '/about', label: 'Our Story' },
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
  const searchButtonRef = useRef(null);
  const searchInputRef = useRef(null);
  const searchPanelRef = useRef(null);
  const mobileMenuButtonRef = useRef(null);
  const mobileNavRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen && !mobileOpen) return undefined;

    const closeOnOutsidePointer = (event) => {
      const target = event.target;
      if (
        searchOpen &&
        !searchPanelRef.current?.contains(target) &&
        !searchButtonRef.current?.contains(target)
      ) {
        setSearchOpen(false);
      }
      if (
        mobileOpen &&
        !mobileNavRef.current?.contains(target) &&
        !mobileMenuButtonRef.current?.contains(target)
      ) {
        setMobileOpen(false);
      }
    };

    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setSearchOpen(false);
      setMobileOpen(false);
      if (searchOpen) searchButtonRef.current?.focus();
      else if (mobileOpen) mobileMenuButtonRef.current?.focus();
    };

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [searchOpen, mobileOpen]);

  const submitSearch = (e) => {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    navigate(`/search?q=${encodeURIComponent(term)}`);
    setSearchOpen(false);
    setQ('');
  };

  const searchForTopic = (term) => {
    navigate(`/search?q=${encodeURIComponent(term)}`);
    setSearchOpen(false);
    setQ('');
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          ref={mobileMenuButtonRef}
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
              {l.clarifier ? <><span>{l.label}</span><small className="nav-link-clarifier">{l.clarifier}</small></> : l.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            ref={searchButtonRef}
            className="icon-btn"
            aria-label={searchOpen ? 'Close site search' : 'Open site search'}
            aria-expanded={searchOpen}
            aria-controls="site-search-panel"
            onClick={() => { setSearchOpen((v) => !v); setMobileOpen(false); }}
          >
            {searchOpen ? <IconClose /> : <IconSearch />}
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

      <div
        ref={searchPanelRef}
        id="site-search-panel"
        className={`search-overlay ${searchOpen ? 'open' : ''}`}
        aria-hidden={!searchOpen}
      >
        <form className="search-form" onSubmit={submitSearch} role="search" aria-label="Search all Culture Space content">
          <input
            ref={searchInputRef}
            className="search-input"
            type="search"
            placeholder="Search language, history, place, event, activity, music..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search the whole site"
          />
          <button type="submit" className="btn btn-primary btn-sm">Search</button>
        </form>
        <div className="search-suggestions" role="group" aria-label="Suggested topics">
          <span>Try a topic:</span>
          <button type="button" onClick={() => searchForTopic('isiZulu')}>isiZulu</button>
          <button type="button" onClick={() => searchForTopic('Pantsula')}>Pantsula</button>
          <button type="button" onClick={() => searchForTopic('Maboneng')}>Maboneng</button>
          <button type="button" onClick={() => searchForTopic('Gusheshe')}>Gusheshe</button>
          <button type="button" onClick={() => searchForTopic('Ndebele beadwork')}>Ndebele beadwork</button>
        </div>
      </div>

      <div ref={mobileNavRef} className={`mobile-nav ${mobileOpen ? 'open' : ''}`} aria-hidden={!mobileOpen}>
        {NAV_LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} onClick={() => setMobileOpen(false)}>
            {l.clarifier ? <><span>{l.label}</span><small className="nav-link-clarifier">{l.clarifier}</small></> : l.label}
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
