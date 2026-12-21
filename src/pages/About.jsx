import React from 'react';
import { Link } from 'react-router-dom';
import Newsletter from '../components/Newsletter.jsx';
import HeritageIcon from '../components/HeritageIcon.jsx';
import { publicAssetUrl } from '../utils/public-asset.js';

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero-bg">
          <img
            src={publicAssetUrl('/images/hero-culture-space.jpg')}
            alt="Contemporary South African streetwear beside a geometric city mural"
          />
          <div className="about-hero-overlay" />
        </div>
        <div className="container">
          <div className="about-hero-content">
            <p className="eyebrow">Our Story</p>
            <h1 className="display-xl">We bring the <br />roots forward.</h1>
            <p className="lead">
              Culture Space is a South African platform for language starters, selected history, places, styles, events and activities—alongside clothing and stories. Discover is a curated guide, not the whole record; Learn is specifically for language practice.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split">
            <div className="about-split-media">
              <img
                src={publicAssetUrl('/images/sa-craft-maker.jpg')}
                alt="Hands arranging glass beads in a craft workshop"
                loading="lazy"
              />
            </div>
            <div className="about-split-content">
              <p className="eyebrow">The Problem We're Solving</p>
              <h2 className="display-lg">Too many of us are drifting from our roots.</h2>
              <p>
                South Africa holds many languages, communities, landscapes and living traditions. Yet it can be hard to find a clear path between a short summary and the fuller story: information is scattered across archives, museums, community projects, research and event pages.
              </p>
              <p>
                Quick labels can flatten distinct histories into a single image. Festivals and events change dates. Product descriptions can suggest cultural meaning without showing who made an item or how that connection is known. These gaps make it harder to learn, participate and buy with confidence.
              </p>
              <p>
                Culture Space is being built as a more useful starting point: approachable context, links to original sources, stories tied to places and eras, and clearer separation between our own products and third-party material. The guide is selective; it should open a trail, not claim to speak for every community.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="about-split">
            <div className="about-split-content">
              <p className="eyebrow">What We Do</p>
              <h2 className="display-lg">Explore more than one kind of story.</h2>
              <p>
                Culture Space is a platform for selected South African heritage topics, language learning and shopping—not only a product catalogue. Discover covers history, places, local styles, events and cultural movements; Learn offers short language starters. Watch links to credited films and reports, including BMX and spinning, while the Journal holds longer stories.
              </p>
              <p>
                Discover is curated and non-exhaustive: it does not cover every South African tradition, all African heritage or all activities. Its summaries link to named sources and make the limits of a short guide visible rather than presenting it as the whole record.
              </p>
              <p>
                Our shop brings together Culture Space designs, heritage-inspired goods, official sportswear and selected archive listings. Catalogue browse tags are editorial product filters—not language labels or proof of who made a piece, where it came from or how it was produced. Product pages show the source and availability details we have; archive listings remain enquiry-first where stock is not verified.
              </p>
              <p>
                A website cannot replace family knowledge, elders, artists or community practitioners—and it cannot solve cultural disconnection by itself. We can make useful starting points easier to find, keep a path open to original sources, and invite people to learn, watch, explore and carry stories forward.
              </p>
              <div className="about-platform-actions">
                <Link to="/discover" className="btn btn-primary">Explore selected Discover topics</Link>
                <Link to="/learn" className="btn btn-outline">Learn a language</Link>
                <Link to="/tv" className="btn btn-outline">Watch &amp; listen</Link>
                <Link to="/shop?view=archive" className="btn btn-outline">Browse the archive</Link>
              </div>
            </div>
            <div className="about-split-media">
              <img
                src={publicAssetUrl('/images/sa-beadwork-jewelry.jpg')}
                alt="Handmade beadwork jewellery in a close editorial view"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section pillars">
        <div className="container">
          <div className="section-heading center">
            <p className="eyebrow eyebrow-center">What We Stand For</p>
            <h2 className="display-lg">Rooted. Proud. Alive.</h2>
            <p className="lead">The values that guide everything we make and every story we tell.</p>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-card-top">
                <span className="value-card-icon"><HeritageIcon type="living" size={34} /></span>
                <span className="value-num">01</span>
              </div>
              <h3>Heritage is alive</h3>
              <p>Heritage is not frozen in a museum. South African languages, styles, music and community practices keep evolving through the people who wear, speak, sing and share them.</p>
            </div>
            <div className="value-card">
              <div className="value-card-top">
                <span className="value-card-icon"><HeritageIcon type="community" size={34} /></span>
                <span className="value-num">02</span>
              </div>
              <h3>Many roots, no single template</h3>
              <p>South Africa’s communities, languages and creative movements have distinct histories and changing identities. We aim to name those differences, credit their sources and resist turning a living practice into one generic look.</p>
            </div>
            <div className="value-card">
              <div className="value-card-top">
                <span className="value-card-icon"><HeritageIcon type="source" size={34} /></span>
                <span className="value-num">03</span>
              </div>
              <h3>Know your story</h3>
              <p>When you know the meaning behind a pattern, a phrase, a song or a place, it changes how you see yourself. We exist to help South Africans reconnect with that meaning.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Culture Space TV */}
      <section className="tv-banner" id="culture-tv">
        <div className="tv-banner-grid">
          <div className="tv-banner-content">
            <p className="eyebrow">Culture Space TV</p>
            <h2 className="display-lg">Our stories, on screen.</h2>
            <p>
              Explore a watchlist of South African heritage films, museum footage and music stories made by independent publishers, broadcasters and heritage organisations.
            </p>
            <p>
              This is a discovery guide, not an in-house video library: we have not verified a Culture Space-produced episode to feature yet. Every selection is labelled with its original maker and links back to its publisher.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 10 }}>
              <Link to="/tv" className="btn btn-primary">Browse the watchlist</Link>
              <a href="https://www.instagram.com/culturespacesa/" target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">Follow Culture Space</a>
            </div>
          </div>
          <Link className="tv-banner-media" to="/tv" aria-label="Explore the third-party heritage video watchlist">
            <img
              src={publicAssetUrl('/images/sa-music-heritage.jpg')}
              alt="A collection of instruments and recordings representing South African music"
              loading="lazy"
            />
            <span className="tv-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M8 5l12 7-12 7z"/></svg>
              <span>Explore videos</span>
            </span>
          </Link>
        </div>
      </section>

      {/* Learn */}
      <section className="section" id="learn">
        <div className="container">
          <div className="about-split">
            <div className="about-split-media">
              <img
                src={publicAssetUrl('/images/sa-language-cards.jpg')}
                alt="Language learning cards featuring South African greetings"
                loading="lazy"
              />
            </div>
            <div className="about-split-content">
              <p className="eyebrow">Learn · South African language starters</p>
              <h2 className="display-lg">Learn a language, one phrase at a time.</h2>
              <p>
                Language carries stories, humour, wisdom and ways of seeing the world. When a language fades, those parts of community life can fade with it.
              </p>
              <p>
                We currently offer short greeting guides in five of South Africa’s twelve official languages: isiZulu, isiXhosa, Sesotho, Setswana and Sesotho sa Leboa. Each links to the free UNISA Open lesson it draws from; the Discover guide names all twelve official languages without treating language as a proxy for identity.
              </p>
              <p>
                These are starter guides rather than a complete course. Choose a language, try a quick check, and explore the source lesson for more.
              </p>
              <Link to="/learn" className="btn btn-outline">Start a language lesson</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-heading center">
            <p className="eyebrow eyebrow-center">Join the Movement</p>
            <h2 className="display-lg">Discover stories. Learn languages. Carry heritage forward.</h2>
            <p className="lead">Explore the selected guide, try a language starter, follow credited stories and shop the collection.</p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginTop: 28 }}>
              <Link to="/shop" className="btn btn-primary">Shop the collection</Link>
              <a href="https://www.instagram.com/culturespacesa/" target="_blank" rel="noopener noreferrer" className="btn btn-outline"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flexShrink:0}}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg> Follow @culturespacesa</a>
            </div>
          </div>
        </div>
      </section>

      <div id="newsletter-signup">
        <Newsletter />
      </div>
    </>
  );
}
