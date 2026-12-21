import React from 'react';
import { Link } from 'react-router-dom';
import BrandMark from './BrandMark.jsx';

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label="Culture Space home">
              <BrandMark className="brand-mark" color="#F6F1E8" accent="#C45A2C" accent2="#D89B3D" />
              <span className="brand-name">
                <span className="brand-name-main">Culture Space</span>
                <span className="brand-name-sub">South African Heritage</span>
              </span>
            </Link>
            <p className="footer-about">
              A South African platform for language learning, selected heritage topics and activities, source-linked stories and heritage-inspired goods. Discover is a curated, non-exhaustive South African guide; Learn is for language starters.
            </p>
            <div className="footer-socials">
              <a className="social-link" href="https://www.instagram.com/culturespacesa/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <IconInstagram />
              </a>
              <a className="social-link" href="https://www.facebook.com/culturespacesa/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <IconFacebook />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><Link to="/shop">All Products</Link></li>
              <li><Link to="/shop?category=Clothing">Clothing</Link></li>
              <li><Link to="/shop?category=Knits+%26+Knitwear">Knits &amp; Knitwear</Link></li>
              <li><Link to="/shop?category=Home+%26+Living">Home &amp; Living</Link></li>
              <li><Link to="/shop?category=Pottery+%26+Ceramics">Pottery &amp; Ceramics</Link></li>
              <li><Link to="/shop?category=Accessories">Accessories</Link></li>
              <li><Link to="/shop?category=Art+%26+Decor">Art &amp; Decor</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/discover">Selected heritage &amp; activities</Link></li>
              <li><Link to="/stories">The Journal</Link></li>
              <li><Link to="/tv">Watch · films &amp; music</Link></li>
              <li><Link to="/learn">Learn · languages</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Help</h4>
            <ul>
              <li><Link to="/contact#delivery">Delivery &amp; Returns</Link></li>
              <li><Link to="/contact#payments">Payments</Link></li>
              <li><Link to="/contact#faq">FAQ</Link></li>
              <li><Link to="/contact">Ask About an Order</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul className="footer-contact">
              <li className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s-7-5.4-7-10.2a7 7 0 1 1 14 0C19 15.6 12 21 12 21z"/><circle cx="12" cy="10" r="2.7"/></svg>
                </span>
                <span>
                  <span className="footer-contact-label">Location</span>
                  Johannesburg, South Africa
                </span>
              </li>
              <li className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 6h16v12H4z"/><path d="m22 7-9.4 6.5a1 1 0 0 1-1.2 0L2 7"/></svg>
                </span>
                <span>
                  <span className="footer-contact-label">Email</span>
                  <a href="mailto:hello@culturespace.co.za">hello@culturespace.co.za</a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Culture Space. All rights reserved. Proudly South African.</p>
          <div className="payment-markers" aria-label="Payment information">
            <span className="pay-marker">Cash or card on delivery</span>
            <span className="pay-marker">Online card availability shown at checkout</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
