import React from 'react';
import { Link } from 'react-router-dom';
import {
  CAPE_TOWN_CULTURE,
  CAPE_TOWN_FESTIVALS,
  CULTURE_SPACE_PRACTICES,
  HERITAGE_DISCOVERY_RESOURCES,
  KASI_STYLE_GUIDES,
  OFFICIAL_LANGUAGE_SOURCES,
  SOUTH_AFRICAN_OFFICIAL_LANGUAGES,
  SOUTH_AFRICAN_PROVINCES,
  SOUTH_AFRICAN_TIMELINE,
} from '../data/sa-culture-guide.js';
import { SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS } from '../data/heritage-activities.js';
import {
  CULTURE_SPACE_FIELD_NOTE_CATEGORY,
  CULTURE_SPACE_FIELD_NOTES,
} from '../data/culture-space-field-notes.js';
import HeritageActivityGuide from '../components/HeritageActivityGuide.jsx';
import HeritageIcon from '../components/HeritageIcon.jsx';
import { publicAssetUrl } from '../utils/public-asset.js';

const TIMELINE_ICONS = {
  'deep-time': 'landscape',
  'early-communities': 'community',
  mapungubwe: 'trade',
  'regional-polities': 'map',
  'colonial-cape': 'ship',
  'nineteenth-century': 'pickaxe',
  'union-and-opposition': 'document',
  'apartheid-resistance': 'activity',
  transition: 'ballot',
  'living-now': 'living',
};
const PRACTICE_ICONS = {
  'source-first': 'source',
  'many-voices': 'community',
  'living-culture': 'living',
  'trust-and-commerce': 'shop',
};
const CAPE_ICONS = { 'kaapse-klopse': 'performance', 'bo-kaap': 'place', 'district-six': 'history' };
const EVENT_ICONS = {
  'tweede-nuwe-jaar': 'festival',
  'cape-town-jazz': 'music',
  'cape-town-carnival': 'dance',
  suidoosterfees: 'performance',
  encounters: 'film',
  'funny-festival': 'performance',
  'mitchells-plain-festival': 'community',
  'festive-lights': 'festival',
  'design-indaba': 'design',
  'cape-town-summer-market': 'market',
};
const STYLE_ICONS = { pantsula: 'dance', kwaito: 'music', izikhothane: 'style', amabhinca: 'music' };
const RESOURCE_ICONS = { sahra: 'archive', saho: 'source', unesco: 'place', 'government-provinces': 'map' };

const PANTSULA_GUIDE = KASI_STYLE_GUIDES.find(({ id }) => id === 'pantsula');
const MAPUNGUBWE_ERA = SOUTH_AFRICAN_TIMELINE.find(({ id }) => id === 'mapungubwe');

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function SourceLinks({ sources }) {
  if (!sources?.length) return null;
  return (
    <div className="discover-source-block">
      <span className="discover-source-label">Sources &amp; further reading</span>
      <ul className="discover-sources">
        {sources.map((source) => (
          <li key={source.href}>
            <a href={source.href} target="_blank" rel="noopener noreferrer">
              {source.label} <ArrowIcon />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TagList({ tags }) {
  if (!tags?.length) return null;
  return (
    <ul className="discover-tags" aria-label="Related topics">
      {tags.slice(0, 5).map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}

export default function Discover() {
  return (
    <>
      <section className="discover-hero">
        <div className="container discover-hero-grid">
          <div className="discover-hero-copy">
            <p className="eyebrow eyebrow-light">Culture Space · Discover · selected South African guide</p>
            <h1 className="display-xl">Many ways in.<br /><em>No single story.</em></h1>
            <p className="lead lead-light">
              Explore selected South African history and places; games, oral traditions, performance, making, foodways and ceremony; local styles and Cape Town events. This curated guide is not a complete record of South African traditions, all African heritage or all activities. For language practice, head to Learn.
            </p>
            <div className="discover-hero-actions">
              <Link className="btn btn-primary" to="/discover#activities">Explore selected activities</Link>
              <Link className="btn btn-outline-light" to="/learn">Learn a language</Link>
            </div>
          </div>
          <div className="discover-hero-aside">
            <div className="discover-hero-mosaic" role="group" aria-label="A visual preview of selected Discover topics">
              <figure className="discover-mosaic-tile discover-mosaic-landscape">
                <img src={publicAssetUrl('/images/sa-landscape-heritage.jpg')} alt="Illustrative South African mountain landscape at dusk" fetchpriority="high" />
                <figcaption><HeritageIcon type="landscape" size={20} /><span>Land &amp; history</span></figcaption>
              </figure>
              <figure className="discover-mosaic-tile discover-mosaic-style">
                <img src={publicAssetUrl('/images/sa-street-style.jpg')} alt="Illustrative contemporary street style in a South African neighbourhood" loading="lazy" />
                <figcaption><HeritageIcon type="style" size={19} /><span>Local styles</span></figcaption>
              </figure>
              <figure className="discover-mosaic-tile discover-mosaic-place">
                <img src={publicAssetUrl('/images/sa-ndebele-mural.jpg')} alt="Illustrative geometric mural on a South African homestead wall" loading="lazy" />
                <figcaption><HeritageIcon type="place" size={19} /><span>Places</span></figcaption>
              </figure>
              <figure className="discover-mosaic-tile discover-mosaic-sound">
                <img src={publicAssetUrl('/images/sa-music-heritage.jpg')} alt="Illustrative microphone, drum and record in a warm studio setting" loading="lazy" />
                <figcaption><HeritageIcon type="music" size={19} /><span>Music &amp; events</span></figcaption>
              </figure>
              <span className="discover-mosaic-stamp"><HeritageIcon type="guide" size={21} /> Illustrative visuals · curated, not exhaustive</span>
            </div>
            <aside className="discover-snapshot" aria-label="Guide coverage">
              <p className="discover-snapshot-kicker">Curated field guide · South Africa</p>
              <div className="discover-snapshot-stat"><strong>{SOUTH_AFRICAN_TIMELINE.length}</strong><span>historic eras in this selection</span></div>
              <div className="discover-snapshot-stat"><strong>{SOUTH_AFRICAN_PROVINCES.length}</strong><span>provincial entry points</span></div>
              <div className="discover-snapshot-stat"><strong>{SOUTH_AFRICAN_OFFICIAL_LANGUAGES.length}</strong><span>official languages listed</span></div>
              <div className="discover-snapshot-stat"><strong>{SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS.length}</strong><span>selected activity areas</span></div>
              <div className="discover-snapshot-stat"><strong>5</strong><span>language starters on Learn</span></div>
              <div className="discover-snapshot-stat"><strong>{KASI_STYLE_GUIDES.length}</strong><span>kasi style entry points</span></div>
              <div className="discover-snapshot-stat"><strong>{CAPE_TOWN_FESTIVALS.length}</strong><span>Cape Town events listed</span></div>
              <p>Selected South African topics—not all South African or African heritage, traditions or activities.</p>
            </aside>
          </div>
        </div>
      </section>

      <nav className="discover-anchor-nav" aria-label="On this page">
        <div className="container discover-anchor-inner">
          <span>Explore</span>
          <Link to="/discover#activities">Activities</Link>
          <Link to="/discover#culture-space-field-notes">Culture Space · events</Link>
          <Link to="/discover#timeline">History</Link>
          <Link to="/discover#cape-town">Cape Town</Link>
          <Link to="/discover#kasi-styles">Kasi styles</Link>
          <Link to="/discover#movement-heritage">Movement &amp; eras</Link>
          <Link to="/discover#languages">Languages</Link>
          <Link to="/discover#provinces">Provinces</Link>
          <Link to="/discover#resources">Sources</Link>
        </div>
      </nav>

      <section className="discover-purpose-section">
        <div className="container discover-purpose-grid">
          <div>
            <p className="eyebrow">What this guide is here to solve</p>
            <h2 className="display-lg">A clearer path from curiosity to context.</h2>
          </div>
          <div className="discover-purpose-copy">
            <p>
              South African history and heritage are often encountered in fragments: a place name, a festival poster, a short clip or a single timeline. Each can leave out the context and voices that make a story meaningful.
            </p>
            <p>
              Discover brings together selected histories, places, styles, events and activities, with concise context and links to original sources. It is a starting point—not a complete record of South African or African heritage, and not a substitute for community knowledge, archives or specialist research. Learn is separate: it is for language starters and practice.
            </p>
          </div>
        </div>
        <div className="container discover-principles-grid">
          {CULTURE_SPACE_PRACTICES.map((practice, index) => (
            <article className="discover-principle-card" key={practice.id}>
              <div className="discover-principle-card-top">
                <span className="discover-principle-icon"><HeritageIcon type={PRACTICE_ICONS[practice.id]} size={29} /></span>
                <span className="discover-card-number">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3>{practice.title}</h3>
              <p>{practice.description}</p>
            </article>
          ))}
        </div>
      </section>

      <HeritageActivityGuide
        sectionId="activities"
        eyebrow="Selected activities · South Africa"
        title="Games, song, making and more."
        intro="Explore source-linked examples across oral tradition, performance, ceremony, festivals, craft, foodways, land knowledge, and games. Community, place and dates are named where the sources support them."
        linkTo="/tv"
        linkLabel="Watch selected, credited coverage"
      />

      <section className="section discover-field-notes-section" id="culture-space-field-notes">
        <div className="container">
          <div className="discover-section-heading discover-field-notes-heading">
            <div>
              <p className="eyebrow">Culture Space category · heritage and city programmes</p>
              <h2 className="display-lg">{CULTURE_SPACE_FIELD_NOTE_CATEGORY.name}: culture in public.</h2>
              <p className="lead">Six short snapshots of living heritage, neighbourhood walks and local programmes.</p>
            </div>
            <aside className="discover-field-notes-callout">
              <span className="discover-field-notes-callout-icon"><HeritageIcon type="guide" size={26} /></span>
              <div>
                <strong>Snapshots, not live listings.</strong>
                <p>Past editions are marked. Check organisers for new dates.</p>
              </div>
            </aside>
          </div>

          <div className="discover-field-notes-grid">
            {CULTURE_SPACE_FIELD_NOTES.map((note) => (
              <article className="discover-field-note-card" key={note.id}>
                <figure className="discover-field-note-visual">
                  <img src={publicAssetUrl(note.image)} alt={note.imageAlt} loading="lazy" />
                  <figcaption>Illustrative visual</figcaption>
                  <span className="discover-field-note-icon"><HeritageIcon type={note.icon} size={23} /></span>
                </figure>
                <div className="discover-field-note-body">
                  <div className="discover-field-note-topline">
                    <span className="discover-field-note-category">{note.category}</span>
                  </div>
                  <p className="discover-field-note-date">{note.dateLabel}</p>
                  <h3>{note.title}</h3>
                  <p className="discover-field-note-location"><HeritageIcon type="place" size={15} /> {note.location}</p>
                  <p className="discover-field-note-summary">{note.cardSummary}</p>
                  <details className="discover-field-note-details">
                    <summary>More context &amp; source <span aria-hidden="true">+</span></summary>
                    <div className="discover-field-note-details-content">
                      <p>{note.summary}</p>
                      <SourceLinks sources={note.sources} />
                    </div>
                  </details>
                </div>
              </article>
            ))}
          </div>
          <p className="discover-field-notes-footnote">
            Selected, place-specific snapshots—not a complete record or live bookings. Check organisers for current editions.
          </p>
        </div>
      </section>

      <section className="section discover-threads-section" id="movement-heritage">
        <div className="container">
          <div className="section-heading-row discover-section-heading">
            <div>
              <p className="eyebrow">A living movement · a historic era</p>
              <h2 className="display-lg">Dance, style and Mapungubwe’s trading world.</h2>
              <p className="lead">Two different entry points: Pantsula, a changing township movement, and Mapungubwe, a historic kingdom. Neither stands in for a whole community or era.</p>
            </div>
            <Link to="/tv" className="link-arrow">Explore credited films &amp; reports</Link>
          </div>

          <div className="discover-thread-grid">
            <article className="discover-thread-card discover-thread-pantsula">
              <div className="discover-thread-topline">
                <span className="discover-thread-topic"><HeritageIcon type={STYLE_ICONS[PANTSULA_GUIDE.id]} size={20} /> Dance · style · movement</span>
                <span>Johannesburg · living culture</span>
              </div>
              <figure className="discover-thread-art discover-thread-art-illustrative">
                <img src={publicAssetUrl('/images/sa-street-style.jpg')} alt="Illustrative contemporary streetwear in a South African neighbourhood." loading="lazy" />
                <figcaption>Illustrative visual · not Pantsula documentation</figcaption>
              </figure>
              <p className="discover-thread-overline">A changing township movement</p>
              <h3>{PANTSULA_GUIDE.name}</h3>
              <p className="discover-thread-summary">Dance and style shaped by distinct crews and places; no single look represents every dancer.</p>
              <details className="discover-thread-details">
                <summary>More context &amp; sources <span aria-hidden="true">+</span></summary>
                <div className="discover-thread-details-content">
                  <p>{PANTSULA_GUIDE.summary}</p>
                  <SourceLinks sources={PANTSULA_GUIDE.sources} />
                </div>
              </details>
            </article>

            <article className="discover-thread-card discover-thread-mapungubwe">
              <div className="discover-thread-topline">
                <span className="discover-thread-topic"><HeritageIcon type={TIMELINE_ICONS[MAPUNGUBWE_ERA.id]} size={20} /> Historic era · trade</span>
                <span>Limpopo · c. 900–1300 CE</span>
              </div>
              <figure className="discover-thread-art discover-thread-art-illustrative">
                <img src={publicAssetUrl('/images/sa-landscape-heritage.jpg')} alt="Illustrative southern African landscape; not a photograph of Mapungubwe." loading="lazy" />
                <figcaption>Illustrative landscape · not the site</figcaption>
              </figure>
              <p className="discover-thread-overline">Kingdom · landscape · long-distance trade</p>
              <h3>{MAPUNGUBWE_ERA.title}</h3>
              <p className="discover-thread-summary">A powerful kingdom near the Limpopo–Shashe confluence, connected to far-reaching trade routes.</p>
              <details className="discover-thread-details">
                <summary>More era context &amp; sources <span aria-hidden="true">+</span></summary>
                <div className="discover-thread-details-content">
                  <p>{MAPUNGUBWE_ERA.summary}</p>
                  <SourceLinks sources={MAPUNGUBWE_ERA.sources} />
                </div>
              </details>
            </article>
          </div>
        </div>
      </section>

      <section className="section discover-history-section" id="timeline">
        <div className="container">
          <div className="section-heading-row discover-section-heading">
            <div>
              <p className="eyebrow">A selective timeline</p>
              <h2 className="display-lg">South African heritage across eras.</h2>
              <p className="lead">From ancient landscapes and communities to colonialism, liberation, democracy and living heritage. Dates are orientation points, not hard borders between people’s histories.</p>
            </div>
            <a href="https://www.gov.za/about-sa/history" target="_blank" rel="noopener noreferrer" className="link-arrow">
              South African Government · history
            </a>
          </div>

          <div className="discover-timeline-grid">
            {SOUTH_AFRICAN_TIMELINE.filter(({ id }) => id !== 'mapungubwe').map((era) => (
              <article className="discover-timeline-card" key={era.id}>
                <div className="discover-timeline-meta">
                  <span className="discover-card-art-icon"><HeritageIcon type={TIMELINE_ICONS[era.id]} size={29} /></span>
                  <span>{era.period}</span>
                </div>
                <h3>{era.title}</h3>
                <p>{era.summary}</p>
                <TagList tags={era.tags} />
                <SourceLinks sources={era.sources} />
              </article>
            ))}
          </div>
          <p className="discover-caveat">
            This national overview uses modern provincial borders for navigation only. Southern African societies and routes long pre-date those borders, and many period labels remain debated. Follow the linked specialist and community sources for fuller accounts.
          </p>
        </div>
      </section>

      <section className="section discover-cape-section" id="cape-town">
        <div className="container">
          <div className="section-heading-row discover-section-heading">
            <div>
              <p className="eyebrow">Cape Town · place, memory and celebration</p>
              <h2 className="display-lg">More than a postcard city.</h2>
              <p className="lead">Explore living traditions and the layered city histories behind them—not just a calendar of dates.</p>
            </div>
            <a href="https://www.capetown.gov.za/local-and-communities/events-and-your-city/find-an-event-in-the-city/signature-cape-town-events/" target="_blank" rel="noopener noreferrer" className="link-arrow">
              City event guide
            </a>
          </div>

          <div className="discover-cape-culture-grid">
            {CAPE_TOWN_CULTURE.map((item) => (
              <article className="discover-culture-card" key={item.id}>
                <div className="discover-card-visual-heading">
                  <span className="discover-card-art-icon"><HeritageIcon type={CAPE_ICONS[item.id]} size={30} /></span>
                  <span className="discover-card-kicker">{item.focus}</span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                <SourceLinks sources={item.sources} />
              </article>
            ))}
          </div>

          <div className="discover-subheading-row">
            <div>
              <p className="eyebrow">Gatherings through the year</p>
              <h3>Festivals, arts and community events.</h3>
            </div>
            <p>Typical seasons are a guide only. Organiser dates, routes, venues and lineups change; verify before making plans.</p>
          </div>
          <div className="discover-events-grid">
            {CAPE_TOWN_FESTIVALS.map((event) => (
              <article className="discover-event-card" key={event.id}>
                <div className="discover-event-heading">
                  <span className="discover-card-art-icon"><HeritageIcon type={EVENT_ICONS[event.id]} size={27} /></span>
                  <span className="discover-event-season">{event.season}</span>
                </div>
                <h4>{event.name}</h4>
                <p>{event.description}</p>
                <SourceLinks sources={event.sources} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section discover-kasi-section" id="kasi-styles">
        <div className="container">
          <div className="section-heading-row discover-section-heading">
            <div>
              <p className="eyebrow">Kasi style · movement · sound</p>
              <h2 className="display-lg">Styles have histories. They are not costumes.</h2>
              <p className="lead">A few selected starting points, each linked to its own context. Township styles and movements change across places, generations and communities.</p>
            </div>
          </div>
          <div className="discover-style-grid">
            {KASI_STYLE_GUIDES.filter(({ id }) => id !== 'pantsula').map((style) => (
              <article className="discover-style-card" key={style.id}>
                <div className="discover-card-visual-heading">
                  <span className="discover-card-art-icon"><HeritageIcon type={STYLE_ICONS[style.id]} size={30} /></span>
                  <span className="discover-card-kicker">{style.timeframe}</span>
                </div>
                <h3>{style.name}</h3>
                <p>{style.summary}</p>
                <TagList tags={style.tags} />
                <SourceLinks sources={style.sources} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section discover-language-section" id="languages">
        <div className="container">
          <div className="discover-language-grid">
            <div className="discover-language-feature">
              <p className="eyebrow">Language reference · identity</p>
              <h2 className="display-lg">Twelve official languages. Five starters in Learn.</h2>
              <figure className="discover-language-image">
                <img src={publicAssetUrl('/images/learn-greeting-conversation.jpg')} alt="Illustrative image of two women sharing a warm everyday greeting in a neighborhood courtyard" loading="lazy" />
                <figcaption><HeritageIcon type="language" size={19} /> Language practice lives in Learn</figcaption>
              </figure>
            </div>
            <div className="discover-language-copy">
              <p>South African Sign Language has been an official language since 26 June 2026, when Proclamation Notice 321 of 2026 brought the Constitution Eighteenth Amendment Act 3 of 2023 into operation. Language, community, ancestry and identity do not map one-to-one; each person’s relationship to them is their own.</p>
              <p>The list below names South Africa’s twelve official languages. The Learn section offers five short, source-linked spoken-language starters. Those lessons are beginnings—not a complete course or a ranking of languages.</p>
              <div className="discover-language-actions">
                <Link to="/learn" className="btn btn-primary">Open Learn · language starters</Link>
                {OFFICIAL_LANGUAGE_SOURCES.map((source) => (
                  <a key={source.href} className="discover-text-link" href={source.href} target="_blank" rel="noopener noreferrer">
                    {source.label} <ArrowIcon />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <ul className="discover-language-list" aria-label="South Africa’s twelve official languages">
            {SOUTH_AFRICAN_OFFICIAL_LANGUAGES.map((language) => (
              <li key={language.id} className={language.kind === 'sign language' ? 'is-sign-language' : ''}>
                <span>{language.name}</span>
                <small>{language.kind}</small>
              </li>
            ))}
          </ul>
          <p className="discover-language-note">This list reflects official-language status, not the full range of languages spoken, signed or practised in South Africa.</p>
        </div>
      </section>

      <section className="section discover-provinces-section" id="provinces">
        <div className="container">
          <div className="section-heading-row discover-section-heading">
            <div>
              <p className="eyebrow">Nine provinces · more than nine stories</p>
              <h2 className="display-lg">Follow heritage by place.</h2>
              <p className="lead">These are curated entry points to sites and collections, not a ranking or a complete inventory. Each province holds many more stories than a card can contain.</p>
            </div>
            <a href="https://whc.unesco.org/en/statesparties/za/" target="_blank" rel="noopener noreferrer" className="link-arrow">
              UNESCO · South Africa
            </a>
          </div>
          <div className="discover-province-grid">
            {SOUTH_AFRICAN_PROVINCES.map((province) => (
              <article className="discover-province-card" key={province.id}>
                <div className="discover-province-head">
                  <span className="discover-province-short">{province.short}</span>
                  <span className="discover-province-icon"><HeritageIcon type="place" size={25} /></span>
                  <span className="discover-province-label">Selected entry point</span>
                </div>
                <h3>{province.name}</h3>
                <p className="discover-card-kicker">{province.focus}</p>
                <p>{province.detail}</p>
                <TagList tags={province.tags} />
                <SourceLinks sources={province.sources} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="discover-resources-section" id="resources">
        <div className="container">
          <div className="section-heading-row discover-section-heading">
            <div>
              <p className="eyebrow">Trace the trail</p>
              <h2 className="display-lg">Go to the source.</h2>
              <p className="lead">Discover is a curated guide to other people’s knowledge and work. Follow these source links for fuller context.</p>
            </div>
          </div>
          <div className="discover-resource-grid">
            {HERITAGE_DISCOVERY_RESOURCES.map((resource) => (
              <a className="discover-resource-card" key={resource.id} href={resource.href} target="_blank" rel="noopener noreferrer">
                <span className="discover-resource-icon"><HeritageIcon type={RESOURCE_ICONS[resource.id]} size={35} /></span>
                <span className="discover-resource-kind">{resource.kind}</span>
                <h3>{resource.name}</h3>
                <p>{resource.description}</p>
                <span className="discover-resource-link">Visit resource <ArrowIcon /></span>
              </a>
            ))}
          </div>
          <div className="discover-final-cta">
            <div>
              <p className="eyebrow">From knowledge to everyday life</p>
              <h3>Discover the stories. Shop with context.</h3>
              <p>Product availability and cultural association should be clear and verified—not assumed from a pattern, a label or a photograph.</p>
            </div>
            <div className="discover-final-actions">
              <Link to="/learn" className="btn btn-outline">Learn a language</Link>
              <Link to="/tv" className="btn btn-outline">Watch &amp; listen</Link>
              <Link to="/shop?view=archive" className="btn btn-primary">Browse archive listings</Link>
              <Link to="/about" className="btn btn-outline">Our purpose</Link>
            </div>
          </div>
          <p className="discover-attribution-note">
            Linked material remains the work of its named creators, communities, institutions and publishers. Culture Space summaries are selective orientation; check each original source for its full context and current details.
          </p>
        </div>
      </section>
    </>
  );
}
