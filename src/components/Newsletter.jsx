import React, { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | success | error

  const onSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    try {
      const key = 'culturespace_newsletter';
      const list = JSON.parse(localStorage.getItem(key) || '[]');
      if (!list.includes(trimmed.toLowerCase())) {
        list.push(trimmed.toLowerCase());
        localStorage.setItem(key, JSON.stringify(list));
      }
    } catch {
      // ignore
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <section className="newsletter">
      <div className="container">
        <div className="newsletter-inner">
          <div>
            <p className="eyebrow">Join the Movement</p>
            <h2 className="display-lg">Heritage, in your inbox.</h2>
            <p className="lead">
              Get new drops, selected South African heritage stories, language starters and credited video picks. No noise — just roots.
            </p>
          </div>
          <div>
            {status === 'success' ? (
              <div className="newsletter-success" role="status" aria-live="polite">
                <strong>Thanks for your interest.</strong> This preview saves your signup in this browser only; email updates will be enabled when a newsletter service is connected.
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={onSubmit}>
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setStatus('idle'); }}
                  aria-label="Email address"
                  required
                />
                <button type="submit" className="btn btn-primary">Subscribe</button>
              </form>
            )}
            {status === 'error' && (
              <p style={{ color: 'var(--danger)', fontSize: 13, marginTop: 10 }}>Please enter a valid email address.</p>
            )}
            <p className="newsletter-note">Preview mode: your email is saved only in this browser. No marketing email is sent from this site yet.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
