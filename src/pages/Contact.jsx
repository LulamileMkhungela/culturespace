import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_NUMBER } from '../config.js';

const FAQS = [
  {
    q: 'Where do you deliver?',
    a: 'We deliver nationwide across South Africa. Delivery fees and estimated times are shown at checkout. Orders over R1,200 qualify for free delivery.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Orders are usually processed within 1–2 working days. Standard delivery typically takes 2–5 working days depending on your location.',
  },
  {
    q: 'What payment methods do you accept?',
    a: WHATSAPP_NUMBER
      ? 'Online card payment through Yoco appears when configured, and cash on delivery is available. WhatsApp order confirmation is also available at checkout.'
      : 'Cash on delivery is available. Online card payment and WhatsApp ordering only appear when those services are configured. For help, email us or message us on Instagram.',
  },
  {
    q: 'Is online payment secure?',
    a: 'When online card payment is available at checkout, it is processed by Yoco. Culture Space does not store card details. If card payment is not shown as available, choose cash or card on delivery instead.',
  },
  {
    q: 'How does Cash on Delivery work?',
    a: 'Select "Cash on Delivery" at checkout and pay the courier when your order arrives. Please have the correct amount ready where possible.',
  },
  {
    q: 'Can I return or exchange an item?',
    a: 'If something isn’t right, please contact us within 7 days of delivery. Items must be unused and in their original condition. We’ll guide you through the return or exchange process.',
  },
  {
    q: 'How do I choose the right size?',
    a: 'Each apparel product includes a size selector on the product page. Kids items show ages (e.g. 2-3Y to 10-11Y). If you’re between sizes, we generally recommend sizing up for a relaxed fit. You can also contact us for help before ordering.',
  },
  {
    q: 'Do you do custom or bulk orders?',
    a: 'Yes — for cultural events, corporate gifts, schools or community groups, reach out to us and we’ll see how we can help.',
  },
];

function IconEmail() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6h16v12H4z" />
      <path d="m22 7-9.4 6.5a1 1 0 0 1-1.2 0L2 7" />
    </svg>
  );
}
function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 5.91 5.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9z" />
    </svg>
  );
}
function IconLocation() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-5.4-7-10.2a7 7 0 1 1 14 0C19 15.6 12 21 12 21z" />
      <circle cx="12" cy="10" r="2.7" />
    </svg>
  );
}
function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06z" />
    </svg>
  );
}
function IconWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.3c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6 0-.2-.7-1.7-1-2.4-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.1 3.1 1.3 3.3c.2.2 2.2 3.4 5.4 4.7.8.3 1.4.5 1.8.7.8.2 1.5.2 2 .1.6-.1 1.8-.7 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.4zM12.1 21h-.1c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-3.9 1 1-3.8-.2-.4A9 9 0 1 1 12.1 21zm7.7-16.6A10.8 10.8 0 0 0 12.2 1C6.2 1 1.3 5.9 1.3 11.9c0 1.9.5 3.8 1.5 5.5L1.2 23l5.8-1.5a10.9 10.9 0 0 0 5.1 1.3h.1c6 0 10.9-4.9 10.9-10.9 0-2.9-1.1-5.6-3.2-7.7z"/>
    </svg>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`accordion ${open ? 'open' : ''}`}>
      <button className="accordion-trigger" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span>{q}</span>
        <span className="accordion-icon" aria-hidden="true">+</span>
      </button>
      {open && <div className="accordion-content"><p>{a}</p></div>}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'General enquiry', message: '' });
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Culture Space] ${form.subject} — ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`);
    window.location.href = `mailto:hello@culturespace.co.za?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const waNumber = (WHATSAPP_NUMBER || '').replace(/[^0-9]/g, '');
  const waLink = waNumber
    ? `https://wa.me/${waNumber}?text=${encodeURIComponent('Hi Culture Space! I have a question.')}`
    : null;

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Contact</span>
          </div>
          <p className="eyebrow">Contact &amp; Help</p>
          <h1 className="display-lg">Let's connect.</h1>
          <p className="lead">Questions about an order, a product, or a collaboration? We're here to help.</p>
        </div>
      </div>

      <div className="container">
        <div className="contact-layout">
          <div className="contact-details">
            <h2>Get in touch</h2>
            <p>
              Culture Space is proudly based in South Africa. Reach out for order support, product questions, collaborations, or cultural partnerships.
            </p>

            <div className="contact-block">
              <span className="contact-block-icon"><IconEmail /></span>
              <div>
                <span className="contact-block-label">Email</span>
                <p><a href="mailto:hello@culturespace.co.za">hello@culturespace.co.za</a></p>
              </div>
            </div>

            <div className="contact-block">
              <span className="contact-block-icon"><IconWhatsApp /></span>
              <div>
                <span className="contact-block-label">WhatsApp</span>
                <p>
                  {waLink
                    ? <a href={waLink} target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp</a>
                    : <>WhatsApp is being set up. In the meantime, <a href="https://www.instagram.com/culturespacesa/" target="_blank" rel="noopener noreferrer">message us on Instagram</a>.</>}
                </p>
              </div>
            </div>

            <div className="contact-block">
              <span className="contact-block-icon"><IconLocation /></span>
              <div>
                <span className="contact-block-label">Location</span>
                <p>Johannesburg, South Africa</p>
              </div>
            </div>

            <div className="contact-block">
              <span className="contact-block-icon"><IconInstagram /></span>
              <div>
                <span className="contact-block-label">Instagram</span>
                <p><a href="https://www.instagram.com/culturespacesa/" target="_blank" rel="noopener noreferrer">@culturespacesa</a></p>
              </div>
            </div>

            <div className="contact-block">
              <span className="contact-block-icon"><IconFacebook /></span>
              <div>
                <span className="contact-block-label">Facebook</span>
                <p><a href="https://www.facebook.com/culturespacesa/" target="_blank" rel="noopener noreferrer">Culture Space SA</a></p>
              </div>
            </div>


          </div>

          <div className="contact-form-wrap">
            <h2>Send a message</h2>
            {sent && (
              <div className="form-success">
                Your email app should have opened with your message ready to send. If it didn't, you can email us directly at <a href="mailto:hello@culturespace.co.za" style={{ color: 'inherit', textDecoration: 'underline' }}>hello@culturespace.co.za</a>.
              </div>
            )}
            <form onSubmit={onSubmit}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="name">Full name *</label>
                  <input id="name" name="name" value={form.name} onChange={onChange} required />
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email address *</label>
                  <input id="email" name="email" type="email" value={form.email} onChange={onChange} required />
                </div>
                <div className="form-field full">
                  <label htmlFor="subject">Subject</label>
                  <select id="subject" name="subject" value={form.subject} onChange={onChange}>
                    <option>General enquiry</option>
                    <option>Order enquiry</option>
                    <option>Delivery question</option>
                    <option>Returns / exchange</option>
                    <option>Product question</option>
                    <option>Collaboration / partnership</option>
                    <option>Bulk / custom order</option>
                  </select>
                </div>
                <div className="form-field full">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" name="message" rows={6} value={form.message} onChange={onChange} required placeholder="How can we help?" style={{ resize: 'vertical' }} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: 20 }}>Send message</button>
            </form>
          </div>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }} id="faq">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Help &amp; FAQ</p>
            <h2 className="display-lg">Good to know.</h2>
          </div>
          <div className="faq-grid">
            <div id="delivery">
              <div className="faq-group-head">
                <span className="faq-group-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 7h11v8H3zM14 10h4l3 3v2h-7v-5z"/><circle cx="8" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>
                </span>
                <div>
                  <h3 className="faq-group-title">Delivery &amp; Returns</h3>
                  <p className="faq-group-copy">Everything you need to know about getting your order.</p>
                </div>
              </div>
              {FAQS.filter((_, i) => [0,1,5].includes(i)).map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
            </div>
            <div id="payments">
              <div className="faq-group-head">
                <span className="faq-group-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>
                </span>
                <div>
                  <h3 className="faq-group-title">Payments</h3>
                  <p className="faq-group-copy">Safe, simple ways to pay.</p>
                </div>
              </div>
              {FAQS.filter((_, i) => [2,3,4].includes(i)).map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
            </div>
          </div>
          <div style={{ marginTop: 48, maxWidth: 860 }} id="sizing">
            <div className="faq-group-head">
              <span className="faq-group-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 7a5.5 5.5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9z"/></svg>
              </span>
              <div>
                <h3 className="faq-group-title">More questions</h3>
                <p className="faq-group-copy">Sizing, custom orders and more.</p>
              </div>
            </div>
            {FAQS.filter((_, i) => [6,7].includes(i)).map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="story-band" style={{ borderRadius: 4, overflow: 'hidden' }}>
            <div className="story-band-grid" style={{ minHeight: 420 }}>
              <div className="story-band-media">
                <img src="https://images.pexels.com/photos/11313729/pexels-photo-11313729.jpeg?auto=compress&cs=tinysrgb&w=1400" alt="Johannesburg city skyline with Ponte Tower" loading="lazy" />
                <div className="story-band-media-overlay" />
              </div>
              <div className="story-band-content">
                <p className="eyebrow">Proudly South African</p>
                <h2 className="display-lg">Built in Joburg.<br />Rooted in Mzansi.</h2>
                <p>Culture Space is a South African brand telling South African stories. Every order supports a vision to keep our heritage visible, valued and alive.</p>
                <a href="https://www.instagram.com/culturespacesa/" target="_blank" rel="noopener noreferrer" className="btn btn-primary"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flexShrink:0}}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg> Follow the journey</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
