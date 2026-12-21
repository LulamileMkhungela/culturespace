import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import HeritageActivityGuide from '../components/HeritageActivityGuide.jsx';
import Newsletter from '../components/Newsletter.jsx';
import { getFeaturedProducts } from '../data/products.js';
import { STORIES } from '../data/stories.js';
import { formatDate } from '../utils/format.js';
import { publicAssetUrl } from '../utils/public-asset.js';
import { UNISA_OPEN_OVERVIEW } from '../data/language-lessons.js';

const FEATURED = getFeaturedProducts().slice(0, 4);
const JOURNAL = [...STORIES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 2);

const ROOTS = [
  {
    culture: 'Culture Space',
    title: 'Culture Space',
    label: 'Modern Mzansi',
    image: '/images/hero-culture-space.jpg',
    alt: 'People in contemporary South African streetwear beside a geometric city mural',
  },
  {
    culture: 'Zulu',
    title: 'Zulu',
    label: 'Catalogue browse label',
    image: '/images/sa-beadwork-jewelry.jpg',
    alt: 'Colourful South African beadwork in a close-up editorial photograph',
  },
  {
    culture: 'Xhosa',
    title: 'Xhosa',
    label: 'Catalogue browse label',
    image: '/images/sa-craft-maker.jpg',
    alt: 'Hands threading glass beads in a craft workshop',
  },
  {
    culture: 'Ndebele',
    title: 'Ndebele',
    label: 'Catalogue browse label',
    image: '/images/sa-ndebele-mural.jpg',
    alt: 'A hand-painted geometric mural on a South African homestead wall',
  },
  {
    culture: 'Basotho',
    title: 'Basotho',
    label: 'Catalogue browse label',
    image: '/images/sa-basotho-blanket.jpg',
    alt: 'A Basotho blanket worn against a highland landscape',
  },
  {
    culture: 'Tsonga',
    title: 'Tsonga',
    label: 'Catalogue browse label',
    image: '/images/sa-beaded-pins.jpg',
    alt: 'Colourful bead details in a South African craft collection',
  },
];

const TIME_LINKS = [
  { year: '1980', label: '1980s' },
  { year: '1990', label: '1990s' },
  { year: '2000', label: '2000s' },
  { year: '2010', label: '2010s' },
  { year: '2026', label: 'Today' },
];

const QUICK_CATEGORIES = ['Clothing', 'Beadwork', 'Sport & Heritage', 'Accessories', 'Art & Decor'];

const CULTURE_PATHWAYS = [
  { number: '01', icon: 'discover', title: 'Discover', detail: 'Selected history, places, styles, events & activities.', to: '/discover', action: 'Explore the guide' },
  { number: '02', icon: 'learn', title: 'Learn', detail: 'Five short, source-linked language starters.', to: '/learn', action: 'Choose a language' },
  { number: '03', icon: 'watch', title: 'Watch', detail: 'Follow credited films, music and sport.', to: '/tv', action: 'Open the watchlist' },
  { number: '04', icon: 'shop', title: 'Shop', detail: 'Explore heritage-inspired goods.', to: '/shop', action: 'Browse products' },
];

const GREETINGS = [
  { word: 'Sawubona!', language: 'isiZulu', meaning: 'Hello · one person' },
  { word: 'Molo!', language: 'isiXhosa', meaning: 'Hello · one person' },
  { word: 'Ahee!', language: 'Setswana', meaning: 'Hello · one person' },
  { word: 'Dumelang!', language: 'Sesotho', meaning: 'Hello · greeting' },
  { word: 'Dumelang!', language: 'Sesotho sa Leboa', meaning: 'Hello · greeting' },
];

function PathwayIcon({ type }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === 'discover' && <><circle cx="16" cy="16" r="11" /><path d="m20.5 11.5-3.2 7.2-5.8 1.8 3.2-7.2 5.8-1.8Z" /><circle cx="16" cy="16" r="1" /></>}
      {type === 'learn' && <><path d="M7 7.5h13a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4h-5l-5 4v-4.5a4 4 0 0 1-3-3.5v-5a4 4 0 0 1 4-4Z" /><path d="M12 13h7M12 17h4" /></>}
      {type === 'watch' && <><rect x="4.5" y="6.5" width="23" height="19" rx="3" /><path d="m13 11 8 5-8 5v-10Z" /></>}
      {type === 'shop' && <><path d="M6 12h20l-1.5 14h-17L6 12Z" /><path d="M11 12V9a5 5 0 0 1 10 0v3" /></>}
    </svg>
  );
}

function HomePathways() {
  return (
    <section className="home-pathways" aria-labelledby="home-pathways-title">
      <div className="container">
        <div className="home-pathways-heading">
          <div>
            <p className="eyebrow">South African stories · four ways in</p>
            <h2 id="home-pathways-title" className="display-lg">Find a way in. Keep following the story.</h2>
          </div>
          <p>Discover selected South African heritage and activities, practise a language, watch credited work or browse products with clearer sourcing details.</p>
        </div>
        <div className="home-pathways-grid">
          {CULTURE_PATHWAYS.map((pathway) => (
            <Link className="home-pathway-card" to={pathway.to} key={pathway.number}>
              <span className="home-pathway-top">
                <span className={`home-pathway-icon home-pathway-icon-${pathway.icon}`}><PathwayIcon type={pathway.icon} /></span>
                <span className="home-pathway-number">{pathway.number}</span>
              </span>
              <h3>{pathway.title}</h3>
              <p>{pathway.detail}</p>
              <span className="home-pathway-action">{pathway.action}<span aria-hidden="true"> ↗</span></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero home-hero">
        <div className="hero-media">
          <img
            src={publicAssetUrl('/images/hero-culture-space.jpg')}
            alt="People in contemporary South African streetwear beside a geometric city mural"
            fetchpriority="high"
          />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <p className="hero-tag">South African heritage · made for now</p>
          <h1 className="hero-title">
            Wear your roots.
            <br />
            <em>Know your story.</em>
          </h1>
          <p className="hero-lead">
            Shop South African clothing and craft, explore a selective guide to history, places and activities, or try a short language starter.
          </p>
          <div className="hero-actions">
            <Link to="/discover" className="btn btn-primary">Explore selected Discover topics</Link>
            <Link to="/shop" className="btn btn-outline-light">Explore the collection</Link>
          </div>
          <p className="home-hero-note">Rooted here. Made for everyday life.</p>
        </div>
      </section>

      <nav className="home-discovery" aria-label="Explore product categories">
        <div className="container home-discovery-inner">
          <span className="home-discovery-label">Explore by</span>
          {QUICK_CATEGORIES.map((category) => (
            <Link key={category} to={`/shop?category=${encodeURIComponent(category)}`} className="home-discovery-link">
              {category}
            </Link>
          ))}
        </div>
      </nav>

      <HomePathways />
      <HeritageActivityGuide
        sectionId="home-activities"
        compact
        domainIds={['games-and-play', 'performing-arts', 'foodways', 'craftsmanship']}
        eyebrow="Selected South African activities · four ways in"
        title="Many ways to play, make, share and perform."
        intro="From a government-documented games programme to Amadiba foodways and Pedi music, follow four community-specific starting points with direct source links."
        linkTo="/discover#activities"
        linkLabel="Explore all eight selected areas"
      />

      <section className="section home-cultures">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Shop · browsing labels</p>
              <h2 className="display-lg">Start with a tag. Follow the story.</h2>
              <p className="lead">These product filters organize catalogue listings; they do not confirm a product’s maker, origin, authenticity or cultural provenance. For source-linked context, start in Discover.</p>
            </div>
            <Link to="/discover" className="link-arrow">Explore the source-linked guide</Link>
          </div>
          <div className="home-culture-grid">
            {ROOTS.map((root) => (
              <Link
                key={root.culture}
                to={`/shop?culture=${encodeURIComponent(root.culture)}`}
                className="category-tile home-culture-card"
              >
                <img src={publicAssetUrl(root.image)} alt={root.alt} loading="lazy" />
                <div className="category-tile-overlay" />
                <div className="category-tile-content">
                  <span className="category-tile-label">{root.label}</span>
                  <h3>{root.title}</h3>
                  <span className="category-tile-cta">Explore <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-timeline" aria-labelledby="home-timeline-title">
        <div className="container home-timeline-inner">
          <div className="home-timeline-heading">
            <p className="eyebrow">Across generations</p>
            <h2 id="home-timeline-title">From 1980 to today.</h2>
          </div>
          <nav className="home-year-links" aria-label="Browse the collection by year">
            {TIME_LINKS.map(({ year, label }) => (
              <Link key={year} to={`/shop?year=${year}`} className="home-year-link">
                <span>{label}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
            <Link to="/shop?year=All" className="home-year-link home-year-link-all">All years</Link>
          </nav>
        </div>
      </section>

      <section className="section home-featured">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">The collection</p>
              <h2 className="display-lg">Rooted pieces, made for now.</h2>
              <p className="lead">A considered selection of heritage-inspired goods, clothing and teamwear.</p>
            </div>
            <Link to="/shop" className="link-arrow">View all</Link>
          </div>
          <div className="product-grid">
            {FEATURED.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="home-story-band">
        <div className="container home-story-grid">
          <div className="home-story-media">
            <img
              src={publicAssetUrl('/images/sa-craft-maker.jpg')}
              alt="Hands threading beads, carrying traditional craft into everyday life"
              loading="lazy"
            />
          </div>
          <div className="home-story-content">
            <p className="eyebrow">Language starters · community stories</p>
            <h2 className="display-lg">Our roots are part of everyday life.</h2>
            <p>
              South African stories travel through what people wear, make, say and share. Here, language practice has its own Learn path, alongside heritage topics and community stories.
            </p>
            <div className="home-greetings" aria-label="Starter greetings from five South African languages">
              {GREETINGS.map(({ word, language, meaning }) => (
                <span className="home-greeting" key={language}>
                  <strong>{word}</strong>
                  <small>{language}</small>
                  <em>{meaning}</em>
                </span>
              ))}
            </div>
            <p className="home-greetings-note">
              Starter phrases sourced from <a href={UNISA_OPEN_OVERVIEW} target="_blank" rel="noopener noreferrer">UNISA Open lessons</a>. Usage can vary by context. <Link to="/learn">Explore language starters</Link>.
            </p>
            <div className="home-story-actions">
              <Link to="/about" className="btn btn-outline-light">Discover our story</Link>
              <Link to="/learn" className="btn btn-outline-light">Try a greeting</Link>
            </div>
          </div>
        </div>
      </section>

      {JOURNAL.length > 0 && (
        <section className="section home-journal">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow">The journal</p>
                <h2 className="display-lg">From people, places and everyday practice.</h2>
              </div>
              <Link to="/stories" className="link-arrow">Read all stories</Link>
            </div>
            <div className="stories-grid home-journal-grid">
              {JOURNAL.map((story) => (
                <article className="story-card" key={story.id}>
                  <Link to={`/stories/${story.id}`} className="story-card-media">
                    <img src={publicAssetUrl(story.image)} alt={story.title} loading="lazy" />
                  </Link>
                  <div className="story-card-meta">
                    <span className="cat">{story.category}</span>
                    <span>{formatDate(story.date)}</span>
                  </div>
                  <h3><Link to={`/stories/${story.id}`}>{story.title}</Link></h3>
                  <p>{story.excerpt}</p>
                  <Link to={`/stories/${story.id}`} className="link-arrow">Read story</Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <Newsletter />
    </>
  );
}
