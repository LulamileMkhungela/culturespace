import React from 'react';
import { Link } from 'react-router-dom';
import Newsletter from '../components/Newsletter.jsx';

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero-bg">
          <img
            src="https://images.pexels.com/photos/7825649/pexels-photo-7825649.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt="South African traditional dancers celebrating culture"
          />
          <div className="about-hero-overlay" />
        </div>
        <div className="container">
          <div className="about-hero-content">
            <p className="eyebrow">Our Story</p>
            <h1 className="display-xl">We bring the <br />roots forward.</h1>
            <p className="lead">
              Culture Space is a South African platform celebrating culture, heritage and the stories behind the country. We exist to reconnect people with where they come from — and to make heritage something you can live, every day.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split">
            <div className="about-split-media">
              <img
                src="https://images.pexels.com/photos/39710444/pexels-photo-39710444.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="South African woman in traditional Xhosa attire representing heritage and culture"
                loading="lazy"
              />
            </div>
            <div className="about-split-content">
              <p className="eyebrow">The Problem We're Solving</p>
              <h2 className="display-lg">Too many of us are drifting from our roots.</h2>
              <p>
                South Africa is one of the most culturally rich countries in the world — 12 official languages, countless traditions, and stories carried through generations in beadwork, song, food, dress, ceremony and place. But in a fast-moving world, many young South Africans are losing touch with that heritage.
              </p>
              <p>
                Languages go unspoken. Stories go untold. Craft traditions fade. The names and meanings behind our landmarks are forgotten. Culture becomes something we visit on Heritage Day instead of something we live.
              </p>
              <p>
                Culture Space was born to change that. We bring South African culture to the forefront — making it visible, accessible, and part of everyday life.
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
              <h2 className="display-lg">Culture, made to be lived.</h2>
              <p>
                Culture Space is more than a store. It's a growing platform built around South African identity — the music, the clothing, the places, the languages, the tribes and the traditions that make us who we are.
              </p>
              <p>
                We tell the stories behind the culture through visual storytelling. We create and curate heritage-inspired goods you can wear and use. We're building spaces to learn our languages and watch our stories on screen. Every part of Culture Space is designed to bring you closer to your roots.
              </p>
              <Link to="/shop" className="btn btn-primary">Explore the shop</Link>
            </div>
            <div className="about-split-media">
              <img
                src="https://images.pexels.com/photos/30092665/pexels-photo-30092665.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Portrait of a woman in traditional attire in South Africa"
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
              <span className="value-num">01</span>
              <h3>Heritage is alive</h3>
              <p>We don't treat culture like a museum piece. South African heritage is living, evolving and meant to be worn, spoken, sung and shared every day.</p>
            </div>
            <div className="value-card">
              <span className="value-num">02</span>
              <h3>Many cultures, one home</h3>
              <p>South Africa's strength is in its diversity. We celebrate Zulu, Xhosa, Ndebele, Basotho, Tsonga, Venda, Pedi, Swati, Tswana, Khoi-San and all the cultures that shape this nation.</p>
            </div>
            <div className="value-card">
              <span className="value-num">03</span>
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
              Culture Space TV is where we bring South African heritage to life through visual storytelling. From landmark histories to local legends, from street culture to traditional ceremonies — we capture the stories behind the country.
            </p>
            <p>
              Follow us on social media for the latest episodes, short documentaries and cultural stories from across South Africa.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 10 }}>
              <a href="https://www.instagram.com/culturespacesa/" target="_blank" rel="noopener noreferrer" className="btn btn-primary"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flexShrink:0}}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg> Watch on Instagram</a>
              <a href="https://www.facebook.com/culturespacesa/" target="_blank" rel="noopener noreferrer" className="btn btn-outline-light"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" style={{flexShrink:0}}><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06z"/></svg> Follow on Facebook</a>
            </div>
          </div>
          <div className="tv-banner-media">
            <img
              src="https://images.pexels.com/photos/13408575/pexels-photo-13408575.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Johannesburg street scene with red clay pots and urban architecture"
              loading="lazy"
            />
            <div className="tv-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M8 5l12 7-12 7z"/></svg>
            </div>
          </div>
        </div>
      </section>

      {/* Learn */}
      <section className="section" id="learn">
        <div className="container">
          <div className="about-split">
            <div className="about-split-media">
              <img
                src="https://images.pexels.com/photos/38153686/pexels-photo-38153686.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="South African woman in traditional attire with colourful beads"
                loading="lazy"
              />
            </div>
            <div className="about-split-content">
              <p className="eyebrow">Culture Space Learn</p>
              <h2 className="display-lg">Learn the language. <br />Keep the culture.</h2>
              <p>
                Language is one of the most powerful carriers of culture. When a language fades, stories, humour, wisdom and ways of seeing the world fade with it.
              </p>
              <p>
                Culture Space Learn is our upcoming education platform — built to help South Africans reconnect with indigenous languages and cultural knowledge through simple, beautiful lessons. From everyday isiZulu and isiXhosa phrases to Sesotho, Sepedi and beyond.
              </p>
              <p>
                <strong style={{ color: 'var(--ink)' }}>Coming soon.</strong> Join our newsletter to be the first to know when we launch.
              </p>
              <a href="#newsletter-signup" className="btn btn-outline" onClick={(e) => { e.preventDefault(); document.querySelector('.newsletter')?.scrollIntoView({ behavior: 'smooth' }); }}>Get launch updates</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-heading center">
            <p className="eyebrow eyebrow-center">Join the Movement</p>
            <h2 className="display-lg">The culture is yours. Carry it.</h2>
            <p className="lead">Follow the journey, shop the collection, and be part of a community that celebrates South African heritage every day.</p>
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
