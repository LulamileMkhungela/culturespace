import React from 'react';
import { Link } from 'react-router-dom';
import { STORIES } from '../data/stories.js';
import { formatDate } from '../utils/format.js';
import Newsletter from '../components/Newsletter.jsx';
import { publicAssetUrl } from '../utils/public-asset.js';

export default function Stories() {
  const [featured, ...rest] = [...STORIES].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>The Journal</span>
          </div>
          <p className="eyebrow">The Journal</p>
          <h1 className="display-lg">Stories behind the culture.</h1>
          <p className="lead">Landmarks, traditions, music, craft and the people keeping South African heritage alive.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {featured && (
            <article style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,0.8fr)', gap: 40, marginBottom: 64, alignItems: 'center' }} className="journal-featured">
              <Link to={`/stories/${featured.id}`} style={{ display: 'block', overflow: 'hidden', borderRadius: 2, background: '#DDD5C8', aspectRatio: '4/3' }}>
                <img src={publicAssetUrl(featured.image)} alt={featured.title} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.82)' }} loading="lazy" />
              </Link>
              <div>
                <div className="story-card-meta">
                  <span className="cat">{featured.category}</span>
                  <span>{formatDate(featured.date)}</span>
                  <span>{featured.readTime}</span>
                  <span>{featured.sources?.length || 0} sources</span>
                </div>
                <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: 14 }}>Featured story</p>
                <h2 className="display-md" style={{ marginBottom: 16 }}>
                  <Link to={`/stories/${featured.id}`}>{featured.title}</Link>
                </h2>
                <p style={{ fontSize: 16, lineHeight: 1.9, color: 'var(--ink-muted)', marginBottom: 22 }}>{featured.excerpt}</p>
                <Link to={`/stories/${featured.id}`} className="link-arrow">Read story</Link>
              </div>
            </article>
          )}

          <div className="stories-grid">
            {rest.map((s) => (
              <article className="story-card" key={s.id}>
                <Link to={`/stories/${s.id}`} className="story-card-media">
                  <img src={publicAssetUrl(s.image)} alt={s.title} loading="lazy" />
                </Link>
                <div className="story-card-meta">
                  <span className="cat">{s.category}</span>
                  <span>{formatDate(s.date)}</span>
                  <span>{s.sources?.length || 0} sources</span>
                </div>
                <h3><Link to={`/stories/${s.id}`}>{s.title}</Link></h3>
                <p>{s.excerpt}</p>
                <Link to={`/stories/${s.id}`} className="link-arrow" style={{ alignSelf: 'flex-start' }}>Read story</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
