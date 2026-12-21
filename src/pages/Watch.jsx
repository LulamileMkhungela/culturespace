import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import HeritageActivityGuide from '../components/HeritageActivityGuide.jsx';
import { HERITAGE_VIDEO_RESOURCES, HERITAGE_VIDEOS } from '../data/heritage-videos.js';

const VIDEO_CATEGORIES = ['All', ...new Set(HERITAGE_VIDEOS.map(({ category }) => category))];
const FEATURED_VIDEO_ID = 'indigenous-games-western-cape-2025';

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5a1 1 0 0 1 1.5-.86l10.3 6a1.6 1.6 0 0 1 0 2.72l-10.3 6A1 1 0 0 1 8 18.5z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export default function Watch() {
  const [category, setCategory] = useState('All');
  const [selectedId, setSelectedId] = useState(FEATURED_VIDEO_ID);
  const [loadedId, setLoadedId] = useState(null);
  const selectedVideo = HERITAGE_VIDEOS.find(({ id }) => id === selectedId) || HERITAGE_VIDEOS[0];
  const videos = useMemo(
    () => category === 'All' ? HERITAGE_VIDEOS : HERITAGE_VIDEOS.filter((video) => video.category === category),
    [category],
  );
  const playerLoaded = Boolean(selectedVideo.youtubeId) && loadedId === selectedVideo.id;

  const featureVideo = (video, play = false) => {
    setSelectedId(video.id);
    setLoadedId(play && video.youtubeId ? video.id : null);
    window.requestAnimationFrame(() => {
      document.getElementById('watch-player')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const changeCategory = (nextCategory) => {
    setCategory(nextCategory);
    const nextVideos = nextCategory === 'All'
      ? HERITAGE_VIDEOS
      : HERITAGE_VIDEOS.filter((video) => video.category === nextCategory);
    if (!nextVideos.some(({ id }) => id === selectedId)) {
      setSelectedId(nextVideos[0]?.id || HERITAGE_VIDEOS[0].id);
      setLoadedId(null);
    }
  };

  return (
    <>
      <section className="watch-hero">
        <div className="container watch-hero-inner">
          <div className="watch-hero-copy">
            <p className="eyebrow eyebrow-light">Culture Space TV · Curated watchlist</p>
            <h1 className="display-xl">Heritage, in <em>motion.</em></h1>
            <p className="lead lead-light">
              Follow selected films and reports on Indigenous Games, isicathamiya, making and festivals—alongside BMX and spinning—through work by their original publishers.
            </p>
            <div className="watch-hero-actions">
              <Link to="/tv#watch-library" className="btn btn-primary">Browse the watchlist</Link>
              <Link to="/discover#activities" className="btn btn-outline-light">Explore the full activity guide</Link>
            </div>
          </div>
          <div className="watch-hero-aside">
            <span className="watch-aside-number">{String(HERITAGE_VIDEOS.length).padStart(2, '0')}</span>
            <span className="watch-aside-rule" aria-hidden="true" />
            <p>Third-party films and event reports. Picks name their publishers and dates where available; past-event coverage is not a current listing.</p>
          </div>
        </div>
      </section>

      <HeritageActivityGuide
        sectionId="watch-topics"
        compact
        domainIds={['games-and-play', 'performing-arts', 'craftsmanship', 'festivals-and-gatherings']}
        eyebrow="Beyond the clip · community context"
        title="A video is one window. Follow its context."
        intro="Pair third-party reports with named communities, place-specific sources and collection context; a short clip is never the whole story."
        linkTo="/discover#activities"
        linkLabel="Open the full selected activity guide"
      />

      <section className="watch-featured-section" aria-labelledby="watch-featured-title">
        <div className="container">
          <div className="watch-featured-heading">
            <div>
              <p className="eyebrow">Featured clip · {selectedVideo.category}</p>
              <h2 id="watch-featured-title" className="display-lg">Follow the clip back to its source.</h2>
            </div>
            <p className="watch-player-note">
              {selectedVideo.dateLabel ? `${selectedVideo.dateLabel} · ` : ''}The player loads only if you choose; playback stays with the original publisher. This dated report is one view of a specific event, not a complete history.
            </p>
          </div>

          <div className="watch-featured-grid">
            <div className="watch-player-card" id="watch-player">
              <div className="watch-player-frame">
                {playerLoaded ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${selectedVideo.youtubeId}?rel=0`}
                    title={`${selectedVideo.title} · ${selectedVideo.maker}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <div className="watch-player-poster">
                    {selectedVideo.posterUrl && (
                      <img
                        src={selectedVideo.posterUrl}
                        alt=""
                        fetchpriority="high"
                        onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }}
                      />
                    )}
                    <div className="watch-player-poster-shade" />
                    <div className="watch-player-poster-content">
                      <span className="watch-video-kicker">Featured · {selectedVideo.category}</span>
                      <h3>{selectedVideo.title}</h3>
                      {selectedVideo.youtubeId ? (
                        <button type="button" className="watch-load-button" onClick={() => setLoadedId(selectedVideo.id)}>
                          <span className="watch-load-icon"><PlayIcon /></span>
                          Load YouTube player
                        </button>
                      ) : (
                        <a
                          href={selectedVideo.watchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="watch-load-button"
                        >
                          <span className="watch-load-icon"><PlayIcon /></span>
                          {selectedVideo.watchLabel || 'Open the publisher page'}
                        </a>
                      )}
                    </div>
                    <span className="watch-player-duration">{selectedVideo.duration}</span>
                  </div>
                )}
              </div>
              <div className="watch-player-caption">
                <div>
                  <span className="watch-video-maker">{selectedVideo.maker}{selectedVideo.dateLabel ? ` · ${selectedVideo.dateLabel}` : ''} <span>· Third-party</span></span>
                  <p>{selectedVideo.description}</p>
                  {selectedVideo.contextHref && (
                    <a href={selectedVideo.contextHref} target="_blank" rel="noopener noreferrer" className="watch-context-link">
                      {selectedVideo.contextLabel} <ArrowIcon />
                    </a>
                  )}
                </div>
                <div className="watch-caption-actions">
                  {playerLoaded && (
                    <button type="button" className="watch-unload-button" onClick={() => setLoadedId(null)}>Close player</button>
                  )}
                  <a href={selectedVideo.watchUrl} target="_blank" rel="noopener noreferrer" className="watch-original-link">
                    Original publisher <ArrowIcon />
                  </a>
                </div>
              </div>
            </div>

            <aside className="watch-editor-note">
              <span className="watch-editor-mark" aria-hidden="true">✳</span>
              <p className="eyebrow">From clip to context</p>
              <h3>A video is one angle, not a whole practice.</h3>
              <p>
                These third-party films document a named competition, collection object or festival edition at a particular time. Follow the named publisher, read community-specific sources and respect local guidance on access and recording.
              </p>
              <p>
                {selectedVideo.category.toLowerCase().includes('spinning')
                  ? 'For spinning, Red Bull’s 2020 event description and its Sam Sam profile give different origin accounts. Treat them as attributed narratives, not a settled history. These clips include high-speed stunts; they are spectator footage, never instructions for public roads.'
                  : 'Dates in this watchlist describe past coverage, not current event schedules. Check organisers for current programmes and details.'}
              </p>
              <Link to="/discover#activities" className="link-arrow">Explore the selected activity guide <span aria-hidden="true">→</span></Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="section watch-library" id="watch-library">
        <div className="container">
          <div className="section-heading-row watch-library-heading">
            <div>
              <p className="eyebrow">Browse by theme</p>
              <h2 className="display-lg">More to explore.</h2>
              <p className="lead">From past event reports to archive material. Dates identify the coverage; check organisers for current programmes and details.</p>
            </div>
            <div className="watch-filters" role="group" aria-label="Filter videos by theme">
              {VIDEO_CATEGORIES.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`watch-filter ${category === item ? 'is-active' : ''}`}
                  aria-pressed={category === item}
                  onClick={() => changeCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="watch-video-grid" aria-live="polite">
            {videos.map((video) => {
              const isSelected = video.id === selectedVideo.id;
              return (
                <article className={`watch-video-card ${isSelected ? 'is-selected' : ''}`} key={video.id}>
                  <div className="watch-video-thumb">
                    {video.posterUrl && (
                      <img
                        src={video.posterUrl}
                        alt=""
                        loading="lazy"
                        onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }}
                      />
                    )}
                    <span className="watch-video-category">{video.category}</span>
                    <span className="watch-video-duration">{video.duration}</span>
                  </div>
                  <div className="watch-video-body">
                    <p className="watch-video-byline">{video.maker}{video.dateLabel ? ` · ${video.dateLabel}` : ''} <span>· Third-party</span></p>
                    <h3>{video.title}</h3>
                    <p className="watch-video-description">{video.description}</p>
                    {video.contextHref && (
                      <a className="watch-video-context" href={video.contextHref} target="_blank" rel="noopener noreferrer">
                        {video.contextLabel} <ArrowIcon />
                      </a>
                    )}
                    <div className="watch-video-actions">
                      {video.youtubeId ? (
                        <button
                          type="button"
                          className="watch-card-play"
                          aria-pressed={isSelected && playerLoaded}
                          onClick={() => featureVideo(video, true)}
                        >
                          <PlayIcon /> {isSelected && playerLoaded ? 'Playing above' : 'Play here'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="watch-card-play"
                          aria-label={`Feature ${video.title} above`}
                          onClick={() => featureVideo(video)}
                        >
                          View details above
                        </button>
                      )}
                      <a href={video.watchUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${video.title} at ${video.maker}`}>
                        <ArrowIcon />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="watch-resources-section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Go deeper</p>
              <h2 className="display-lg">Follow the archive.</h2>
              <p className="lead">Visit museums, archives, organisers and heritage authorities for original records and current event information.</p>
            </div>
          </div>
          <div className="watch-resource-grid">
            {HERITAGE_VIDEO_RESOURCES.map((resource) => (
              <a className="watch-resource-card" key={resource.id} href={resource.href} target="_blank" rel="noopener noreferrer">
                <span className="watch-resource-kind">{resource.kind}</span>
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                <span className="watch-resource-link">Visit resource <ArrowIcon /></span>
              </a>
            ))}
          </div>
          <div className="watch-next-paths">
            <p className="eyebrow">Keep following the thread</p>
            <Link to="/discover">Explore selected heritage &amp; activities <ArrowIcon /></Link>
            <Link to="/learn">Start a language lesson <ArrowIcon /></Link>
            <Link to="/shop?view=archive">Browse the heritage archive <ArrowIcon /></Link>
          </div>
          <p className="watch-attribution-note">
            External videos and resources stay with their original publishers. Culture Space curates this discovery guide; it does not host or claim ownership of third-party material.
          </p>
        </div>
      </section>
    </>
  );
}
