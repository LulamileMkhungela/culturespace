import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { getStoryById, STORIES } from '../data/stories.js';
import { formatDate } from '../utils/format.js';
import Newsletter from '../components/Newsletter.jsx';
import { publicAssetUrl } from '../utils/public-asset.js';

export default function StoryDetail() {
  const { id } = useParams();
  const story = getStoryById(id);

  if (!story) {
    return (
      <div className="section">
        <div className="container" style={{ textAlign: 'center', padding: '40px 0' }}>
          <p className="eyebrow eyebrow-center">Story not found</p>
          <h1 className="display-lg" style={{ marginBottom: 16 }}>This story wandered off.</h1>
          <Link to="/stories" className="btn btn-primary">Back to the Journal</Link>
        </div>
      </div>
    );
  }

  const more = STORIES.filter((s) => s.id !== story.id).slice(0, 2);

  return (
    <>
      <div className="story-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <Link to="/stories">The Journal</Link>
            <span className="breadcrumb-sep">/</span>
            <span>{story.title}</span>
          </div>
          <div className="story-hero-inner">
            <div className="story-hero-meta">
              <span className="cat">{story.category}</span>
              <span>{formatDate(story.date)}</span>
              <span>{story.readTime}</span>
              <span>By {story.author}</span>
            </div>
            <h1>{story.title}</h1>
            <p className="story-hero-lead">{story.excerpt}</p>
          </div>
          <img className="story-hero-image" src={publicAssetUrl(story.image)} alt={story.title} />
        </div>
      </div>

      <div className="container">
        <div className="story-body">
          {story.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          {story.sources?.length > 0 && (
            <aside className="story-sources" aria-labelledby="story-sources-title">
              <p className="eyebrow">Read beyond this summary</p>
              <h2 id="story-sources-title">Sources &amp; further reading</h2>
              <p>These named publishers provide the fuller accounts. Culture Space’s story is a selective introduction, not a substitute for them.</p>
              <ul>
                {story.sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}<span aria-hidden="true"> ↗</span></a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
          <div className="story-detail-actions">
            <Link to="/stories" className="link-arrow">Back to the Journal</Link>
            <Link to="/discover" className="btn btn-outline btn-sm">Explore selected heritage &amp; activities</Link>
            <Link to="/shop?view=archive" className="btn btn-primary btn-sm">Browse the heritage archive</Link>
          </div>
        </div>
      </div>

      {more.length > 0 && (
        <section className="section" style={{ paddingTop: 0, background: 'var(--bone)' }}>
          <div className="container">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow">More stories</p>
                <h2 className="display-lg">Keep reading.</h2>
              </div>
            </div>
            <div className="stories-grid">
              {more.map((s) => (
                <article className="story-card" key={s.id}>
                  <Link to={`/stories/${s.id}`} className="story-card-media">
                    <img src={publicAssetUrl(s.image)} alt={s.title} loading="lazy" />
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
      )}

      <Newsletter />
    </>
  );
}
