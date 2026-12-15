import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import Newsletter from '../components/Newsletter.jsx';
import { getFeaturedProducts, PRODUCTS } from '../data/products.js';
import { STORIES } from '../data/stories.js';
import { formatDate } from '../utils/format.js';

const FEATURED = getFeaturedProducts().slice(0, 4);
const JOURNAL = STORIES.slice(0, 3);

function IconTruck() {
  return (<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 7h11v8H3zM14 10h4l3 3v2h-7v-5z"/><circle cx="8" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>);
}
function IconShield() {
  return (<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="m9 12 2 2 4-5"/></svg>);
}
function IconCash() {
  return (<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M7 9h.01M17 15h.01"/></svg>);
}
function IconHeart() {
  return (<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 7a5.5 5.5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9z"/></svg>);
}
function IconPlay() {
  return (<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M8 5l12 7-12 7z"/></svg>);
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-media">
          <img
            src="https://images.pexels.com/photos/39710444/pexels-photo-39710444.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt="South African woman in vibrant traditional Xhosa attire standing in a natural landscape"
            fetchPriority="high"
          />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <p className="hero-tag">South African Culture, Reimagined</p>
          <h1 className="hero-title">
            Wear your roots.
            <br />
            <em>Know your story.</em>
          </h1>
          <p className="hero-lead">
            Culture Space is a home for South African heritage — where clothing, beadwork, music, sport, art and tradition meet the now. From old-school classics to modern Mzansi style. Reconnect with where you come from.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary">Shop the collection</Link>
            <Link to="/about" className="btn btn-outline-light">Our story</Link>
          </div>
          <div className="hero-trust">
            <div className="hero-trust-item">
              <span className="hero-trust-icon"><IconTruck /></span>
              <div><strong>Nationwide delivery</strong><span>Free on orders over R1,200</span></div>
            </div>
            <div className="hero-trust-item">
              <span className="hero-trust-icon"><IconShield /></span>
              <div><strong>Secure checkout</strong><span>Pay safely with Yoco</span></div>
            </div>
            <div className="hero-trust-item">
              <span className="hero-trust-icon"><IconCash /></span>
              <div><strong>Cash on delivery</strong><span>Pay when it arrives</span></div>
            </div>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <span className="hero-scroll-line"></span>
          <span>Scroll</span>
        </div>
      </section>

      {/* INTRO STRIP */}
      <div className="intro-strip">
        <div className="container">
          <div className="intro-strip-inner">
            <div className="intro-strip-item">
              <span className="intro-strip-icon"><IconHeart /></span>
              <div><strong>Rooted in heritage</strong>Made to celebrate South African culture</div>
            </div>
            <div className="intro-strip-item">
              <span className="intro-strip-icon"><IconTruck /></span>
              <div><strong>Delivered nationwide</strong>From Joburg to Cape Town and beyond</div>
            </div>
            <div className="intro-strip-item">
              <span className="intro-strip-icon"><IconShield /></span>
              <div><strong>Easy & secure</strong>Yoco payments or cash on delivery</div>
            </div>
            <div className="intro-strip-item">
              <span className="intro-strip-icon"><IconCash /></span>
              <div><strong>Real support</strong>We're here to help on WhatsApp & email</div>
            </div>
          </div>
        </div>
      </div>

      {/* SHOP BY CULTURE */}
      <section className="section pillars">
        <div className="container">
          <div className="section-heading center">
            <p className="eyebrow eyebrow-center">Shop by Culture / Language</p>
            <h2 className="display-lg">Many cultures. One home.</h2>
            <p className="lead">Pick a culture or language to see products from that tradition — clothing, beadwork, art, accessories and more. Or choose Culture Space (General) for a modern mix.</p>
          </div>
          <div className="pillars-grid culture-cards-grid">
            {[
              { name: 'Culture Space', label: 'Culture Space (General / Mix)', desc: 'The general collection — modern Mzansi style, sport, music, art, accessories and mixed heritage pieces.', img: '/images/sa-street-style.jpg' },
              { name: 'Zulu', label: 'Zulu', desc: 'Beadwork, clothing, art and heritage pieces inspired by Zulu culture.', img: 'https://images.pexels.com/photos/30333006/pexels-photo-30333006.jpeg?auto=compress&cs=tinysrgb&w=900' },
              { name: 'Xhosa', label: 'Xhosa', desc: 'Beadwork, clothing, prints and accessories inspired by Xhosa tradition.', img: 'https://images.pexels.com/photos/39710444/pexels-photo-39710444.jpeg?auto=compress&cs=tinysrgb&w=900' },
              { name: 'Ndebele', label: 'Ndebele', desc: 'Bold geometry across clothing, beadwork, art and accessories.', img: 'https://images.pexels.com/photos/37692124/pexels-photo-37692124.jpeg?auto=compress&cs=tinysrgb&w=900' },
              { name: 'Basotho', label: 'Basotho', desc: 'Blanket-inspired clothing, accessories and art with Basotho heritage.', img: '/images/sa-shweshwe-fabric.jpg' },
              { name: 'Tsonga', label: 'Tsonga', desc: 'Colourful clothing, beadwork, accessories and art inspired by Tsonga culture.', img: 'https://images.pexels.com/photos/7825649/pexels-photo-7825649.jpeg?auto=compress&cs=tinysrgb&w=900' },
              { name: 'Venda', label: 'Venda', desc: 'Traditional-inspired wraps, beadwork and art celebrating Venda heritage.', img: 'https://images.pexels.com/photos/38153686/pexels-photo-38153686.jpeg?auto=compress&cs=tinysrgb&w=900' },
              { name: 'Sepedi', label: 'Sepedi (Pedi)', desc: 'Bright colour, beadwork and heritage pieces inspired by Sepedi culture.', img: 'https://images.pexels.com/photos/32568147/pexels-photo-32568147.jpeg?auto=compress&cs=tinysrgb&w=900' },
            ].map((c) => (
              <Link key={c.name} to={`/shop?culture=${encodeURIComponent(c.name)}`} className="category-tile" style={{ aspectRatio: '4/5', minHeight: 280 }}>
                <img src={c.img} alt={`${c.label} culture`} loading="lazy" />
                <div className="category-tile-overlay" />
                <div className="category-tile-content">
                  <span className="category-tile-label">{c.name === 'Culture Space' ? 'General / Mix' : 'Culture / Language'}</span>
                  <h3 style={{ fontSize: c.name === 'Culture Space' ? 28 : undefined }}>{c.label}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.84)', fontSize: 13, lineHeight: 1.7, marginBottom: 14, maxWidth: 320 }}>{c.desc}</p>
                  <span className="category-tile-cta">Shop {c.name === 'Culture Space' ? 'Culture Space' : c.name} <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SHOP BY ERA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Shop by Era / Decade</p>
              <h2 className="display-lg">From the 50s to now.</h2>
              <p className="lead">Pick a time — 1950s Sophiatown, 60s soul, 70s resistance, 80s pantsula, 90s freedom & kwaito, 2000s Y2K, or modern Mzansi. Every era includes <strong style={{color:'var(--ink)'}}>all types</strong> (clothing, sport, music, art, beadwork, accessories, cultural goods) and <strong style={{color:'var(--ink)'}}>all cultures/languages</strong>.</p>
            </div>
            <Link to="/shop" className="link-arrow">Browse all</Link>
          </div>
          <div className="era-tiles-grid">
            {[
              { value: 'Traditional / Heritage', title: 'Traditional / Heritage', desc: 'Timeless cultural pieces, beadwork, traditional dress and heritage craft.', img: 'https://images.pexels.com/photos/37692124/pexels-photo-37692124.jpeg?auto=compress&cs=tinysrgb&w=900' },
              { value: '1950s', title: '1950s', desc: 'Sophiatown, Drum era, jazz and sharp street style.', img: '/images/sa-music-heritage.jpg' },
              { value: '1960s', title: '1960s', desc: 'Soul, jazz, exile sounds and liberation spirit.', img: '/images/sa-music-heritage.jpg' },
              { value: '1970s', title: '1970s', desc: 'Township soul, resistance, youth power and heritage pride.', img: 'https://images.pexels.com/photos/11313729/pexels-photo-11313729.jpeg?auto=compress&cs=tinysrgb&w=900' },
              { value: '1980s', title: '1980s', desc: 'Pantsula, township pop, kasi style and dance culture.', img: '/images/sa-street-style.jpg' },
              { value: '1990s', title: '1990s', desc: 'Freedom era, kwaito, Bafana ’96 and Madiba pride.', img: '/images/sa-football-supporters.jpg' },
              { value: '2000s', title: '2000s', desc: 'Y2K Mzansi, kasi flavour, dance and street culture.', img: '/images/sa-street-style.jpg' },
              { value: '2010s-Now', title: '2010s–Now', desc: 'Modern Mzansi: amapiano, streetwear and new heritage drops.', img: '/images/sa-street-style.jpg' },
            ].map((era) => (
              <Link key={era.value} to={`/shop?era=${encodeURIComponent(era.value)}`} className="category-tile era-tile">
                <img src={era.img} alt={era.title} loading="lazy" />
                <div className="category-tile-overlay" />
                <div className="category-tile-content era-tile-content">
                  <span className="category-tile-label">Era</span>
                  <h3>{era.title}</h3>
                  <p>{era.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Shop by Category</p>
              <h2 className="display-lg">Find your piece of heritage.</h2>
              <p className="lead">From tribe-inspired clothing, knits and beadwork to sport, music, art, pottery, home decor and cultural goods — old school to new school.</p>
            </div>
            <Link to="/shop" className="link-arrow">Shop all products</Link>
          </div>
          <div className="category-grid">
            <Link to="/shop?category=Clothing" className="category-tile">
              <img src="https://images.pexels.com/photos/38153869/pexels-photo-38153869.jpeg?auto=compress&cs=tinysrgb&w=900" alt="South African woman wearing vibrant traditional attire" loading="lazy" />
              <div className="category-tile-overlay" />
              <div className="category-tile-content">
                <span className="category-tile-label">Old to Now</span>
                <h3>Clothing</h3>
                <span className="category-tile-cta">Shop clothing <span aria-hidden="true">→</span></span>
              </div>
            </Link>
            <Link to="/shop?category=Beadwork" className="category-tile">
              <img src="https://images.pexels.com/photos/37692124/pexels-photo-37692124.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Colorful traditional South African beaded patterns close up" loading="lazy" />
              <div className="category-tile-overlay" />
              <div className="category-tile-content">
                <span className="category-tile-label">Handcrafted</span>
                <h3>Beadwork</h3>
                <span className="category-tile-cta">Shop beadwork <span aria-hidden="true">→</span></span>
              </div>
            </Link>
            <Link to="/shop?category=Sport+%26+Heritage" className="category-tile">
              <img src="/images/sa-football-supporters.jpg" alt="South African football supporters celebrating in green and gold" loading="lazy" />
              <div className="category-tile-overlay" />
              <div className="category-tile-content">
                <span className="category-tile-label">Pride</span>
                <h3>Sport &amp; Heritage</h3>
                <span className="category-tile-cta">Shop sport <span aria-hidden="true">→</span></span>
              </div>
            </Link>
            <Link to="/shop?category=Paintings+%26+Prints" className="category-tile">
              <img src="https://images.pexels.com/photos/34415021/pexels-photo-34415021.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Blyde River Canyon landscape in South Africa" loading="lazy" />
              <div className="category-tile-overlay" />
              <div className="category-tile-content">
                <span className="category-tile-label">Art</span>
                <h3>Paintings &amp; Prints</h3>
                <span className="category-tile-cta">Shop art <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
            {[
              { label: 'Knits & Knitwear', to: '/shop?category=Knits+%26+Knitwear', icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 3c-2 0-3.5 1.5-3.5 3.5V9L4 12v7h16v-7l-4.5-3V6.5C15.5 4.5 14 3 12 3z"/><path d="M8.5 9 12 11l3.5-2"/></svg> },
              { label: 'Home & Living', to: '/shop?category=Home+%26+Living', icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/></svg> },
              { label: 'Pottery & Ceramics', to: '/shop?category=Pottery+%26+Ceramics', icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M8 3h8l-1 5c2 1 3 3 3 5 0 3.3-2.7 6-6 6s-6-2.7-6-6c0-2 1-4 3-5L8 3z"/><path d="M9 7h6"/></svg> },
              { label: 'Music & Culture', to: '/shop?category=Music+%26+Culture', icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M9 18V5l10-2v13"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/></svg> },
              { label: 'Art & Decor', to: '/shop?category=Art+%26+Decor', icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.8l6.5-.9L12 3z"/></svg> },
              { label: 'Accessories', to: '/shop?category=Accessories', icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 8V6a6 6 0 1 1 12 0v2"/><path d="M3 8h18l-1 13H4L3 8z"/></svg> },
              { label: 'Footwear', to: '/shop?category=Footwear', icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 14s1-2 4-2 4 2 7 2 5-2 5-2v4c0 1-1 2-2 2h-2c-1 0-2-.5-3-1-.7-.4-1.5-1-3-1s-2.3.6-3 1c-1 .5-2 1-3 1H4z"/><path d="M8 12V8a2 2 0 0 1 2-2h1"/></svg> },
              { label: 'Cultural Goods', to: '/shop?category=Cultural+Goods', icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M15 22v-4a3 3 0 0 0-6 0v4M2 7h20v5H2z"/><path d="M12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg> },
            ].map((item) => (
              <Link key={item.label} to={item.to} className="btn btn-outline btn-sm">{item.icon} {item.label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">The Collection</p>
              <h2 className="display-lg">Rooted pieces, made for now.</h2>
              <p className="lead">Heritage-inspired merchandise and cultural goods that celebrate the stories, symbols and spirit of South Africa.</p>
            </div>
            <Link to="/shop" className="link-arrow">View all</Link>
          </div>
          <div className="product-grid">
            {FEATURED.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 12 }).map((_, i) => (
            <React.Fragment key={i}>
              <span className="marquee-item">Culture is Calling</span>
              <span className="marquee-diamond" />
              <span className="marquee-item">Rooted in Heritage</span>
              <span className="marquee-diamond" />
              <span className="marquee-item">Made for Now</span>
              <span className="marquee-diamond" />
              <span className="marquee-item">Proudly South African</span>
              <span className="marquee-diamond" />
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* LANGUAGES / ROOTS */}
      <section className="section" style={{ paddingBottom: 24 }}>
        <div className="container">
          <div className="section-heading center">
            <p className="eyebrow eyebrow-center">Many Voices, One Home</p>
            <h2 className="display-lg">Heritage lives in our languages.</h2>
            <p className="lead">South Africa has 12 official languages. Each one carries stories, humour, wisdom and ways of seeing the world. Culture Space celebrates the cultures and languages that shape who we are.</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginTop: 8 }}>
            {[
              { word: 'Sawubona', lang: 'isiZulu' },
              { word: 'Molo', lang: 'isiXhosa' },
              { word: 'Dumela', lang: 'Sesotho / Setswana' },
              { word: 'Avuxeni', lang: 'Xitsonga' },
              { word: 'Ndaa', lang: 'Tshivenda' },
              { word: 'Thobela', lang: 'Sepedi' },
              { word: 'Lotjhani', lang: 'isiNdebele' },
            ].map((g) => (
              <div key={g.lang} style={{ background: '#FBF8F3', border: '1px solid rgba(26,22,18,0.1)', borderRadius: 2, padding: '14px 18px', minWidth: 140, textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--ink)', lineHeight: 1.1, marginBottom: 6 }}>{g.word}</div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ochre)' }}>{g.lang}</div>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: 18, fontSize: 13, color: 'var(--ink-muted)' }}>
            A greeting is more than a word — it’s a way of saying <em style={{ color: 'var(--ink-soft)' }}>“I see you.”</em>
          </p>
        </div>
      </section>

      {/* WHAT WE DO / PILLARS */}
      <section className="section">
        <div className="container">
          <div className="section-heading center">
            <p className="eyebrow eyebrow-center">More Than a Store</p>
            <h2 className="display-lg">A platform for culture.</h2>
            <p className="lead">Culture Space is building a home for South African heritage — through the things you wear, the stories you read, the sounds you hear, and the languages you speak.</p>
          </div>
          <div className="pillars-grid">
            <div className="pillar">
              <div className="pillar-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M6 7V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12l-4-2-4 2-4-2V7z"/><path d="M6 7H5a2 2 0 0 0-2 2v9l3-1.5"/></svg>
              </div>
              <h3>The Journal</h3>
              <p>Stories behind the culture — landmarks, traditions, food, music and the people keeping heritage alive.</p>
            </div>
            <div className="pillar">
              <div className="pillar-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 8h18l-1 12H4L3 8z"/><path d="M8 8a4 4 0 1 1 8 0"/></svg>
              </div>
              <h3>Heritage Shop</h3>
              <p>Rare cultural goods and heritage-inspired merchandise made to be worn, used and gifted with pride.</p>
            </div>
            <div className="pillar">
              <div className="pillar-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="m9 9 6 3-6 3z" fill="currentColor" stroke="none"/></svg>
              </div>
              <h3>Culture Space TV</h3>
              <p>Visual storytelling that brings South African landmarks, local history and living culture to the screen.</p>
            </div>
            <div className="pillar">
              <div className="pillar-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 5h10a3 3 0 0 1 3 3v11H7a3 3 0 0 0-3 3V5z"/><path d="M7 19h12V8h-2"/></svg>
              </div>
              <h3>Learn</h3>
              <p>Language and culture lessons that help the next generation reconnect with the words of home. Coming soon.</p>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">The Journal</p>
              <h2 className="display-lg">Stories behind the culture.</h2>
            </div>
            <Link to="/stories" className="link-arrow">Read all stories</Link>
          </div>
          <div className="stories-grid">
            {JOURNAL.map((s) => (
              <article className="story-card" key={s.id}>
                <Link to={`/stories/${s.id}`} className="story-card-media">
                  <img src={s.image} alt={s.title} loading="lazy" />
                </Link>
                <div className="story-card-meta">
                  <span className="cat">{s.category}</span>
                  <span>{formatDate(s.date)}</span>
                </div>
                <h3><Link to={`/stories/${s.id}`}>{s.title}</Link></h3>
                <p>{s.excerpt}</p>
                <Link to={`/stories/${s.id}`} className="link-arrow" style={{ alignSelf: 'flex-start' }}>Read story</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CULTURE SPACE TV / LEARN */}
      <section className="tv-banner" id="culture-tv">
        <div className="tv-banner-grid">
          <div className="tv-banner-content">
            <p className="eyebrow">Culture Space TV &amp; Learn</p>
            <h2 className="display-lg">See it. Hear it. <br />Learn it.</h2>
            <p>
              Culture Space is growing into a full cultural platform. We're building spaces to watch, listen and learn — so heritage isn't just remembered, it's lived.
            </p>
            <div className="tv-features">
              <div className="tv-feature">
                <span className="tv-feature-icon">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 5l10 7-10 7z"/></svg>
                </span>
                <span><strong style={{ color: '#F6F1E8' }}>Culture Space TV</strong> — visual stories of South African landmarks, history and living culture.</span>
              </div>
              <div className="tv-feature">
                <span className="tv-feature-icon">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 5h10a3 3 0 0 1 3 3v11H7a3 3 0 0 0-3 3V5z"/></svg>
                </span>
                <span><strong style={{ color: '#F6F1E8' }}>Learn</strong> — language lessons and cultural education to help you reconnect with your roots.</span>
              </div>
              <div className="tv-feature">
                <span className="tv-feature-icon">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>
                </span>
                <span><strong style={{ color: '#F6F1E8' }}>Community</strong> — a growing movement of South Africans celebrating who they are.</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <a href="https://www.instagram.com/culturespacesa/" target="_blank" rel="noopener noreferrer" className="btn btn-primary"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flexShrink:0}}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg> Follow on Instagram</a>
              <Link to="/about#learn" className="btn btn-outline-light">Learn more</Link>
            </div>
          </div>
          <div className="tv-banner-media">
            <img
              src="/images/sa-music-heritage.jpg"
              alt="Hands playing traditional African drums, representing South African music and culture"
              loading="lazy"
            />
            <div className="tv-play" aria-hidden="true">
              <IconPlay />
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
