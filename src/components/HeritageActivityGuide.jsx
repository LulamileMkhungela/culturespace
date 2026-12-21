import React from 'react';
import { Link } from 'react-router-dom';
import HeritageIcon from './HeritageIcon.jsx';
import {
  HERITAGE_ACTIVITY_SCOPE_NOTE,
  SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS,
} from '../data/heritage-activities.js';

function SourceLinks({ sources, compact = false }) {
  if (!sources?.length) return null;
  const visibleSources = compact ? sources.slice(0, 2) : sources;

  return (
    <div className="heritage-activity-sources">
      <span className="heritage-activity-source-label">Source{visibleSources.length > 1 ? 's' : ''}</span>
      {visibleSources.map((source) => (
        <a href={source.href} key={source.href} target="_blank" rel="noopener noreferrer">
          {source.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

function ActivityCard({ domain, compact }) {
  const examples = compact ? domain.examples?.slice(0, 1) : domain.examples;
  const cardTitleId = `heritage-activity-${domain.id}-title`;

  return (
    <article
      className={`heritage-activity-card ${compact ? 'is-compact' : ''}`}
      id={compact ? undefined : `activity-${domain.id}`}
      aria-labelledby={cardTitleId}
    >
      <header className="heritage-activity-card-heading">
        <span className="heritage-activity-icon"><HeritageIcon type={domain.icon} size={25} /></span>
        <div>
          <p className="heritage-activity-kicker">{domain.kicker}</p>
          <h3 id={cardTitleId}>{domain.title}</h3>
        </div>
      </header>
      <p className="heritage-activity-summary">{domain.summary}</p>

      {domain.games?.length > 0 && (
        <div className="heritage-game-list-block">
          <p className="heritage-game-list-label">Codes named in the 2015 festival account</p>
          <ul className="heritage-game-list" aria-label="Indigenous Games Festival codes listed in a 2015 South African Government account">
            {domain.games.map((game) => <li key={game.id}>{game.name}</li>)}
          </ul>
        </div>
      )}

      {examples?.length > 0 && (
        <div className="heritage-activity-examples">
          {examples.map((example) => (
            <div className="heritage-activity-example" key={example.title}>
              <h4>{example.title}</h4>
              <p className="heritage-activity-context">{example.context}</p>
              <p>{example.description}</p>
              <SourceLinks sources={example.sources} compact={compact} />
            </div>
          ))}
        </div>
      )}

      <SourceLinks sources={domain.sources} compact={compact} />

      {compact && (
        <Link className="heritage-activity-more" to={`/discover#activity-${domain.id}`}>
          Read this selected entry <span aria-hidden="true">↗</span>
        </Link>
      )}
    </article>
  );
}

export default function HeritageActivityGuide({
  sectionId,
  domainIds,
  compact = false,
  eyebrow = 'Selected activities · South Africa',
  title = 'Many ways to play, make, gather and remember.',
  intro = 'Explore a source-linked selection of activities, with community and place named wherever the sources allow.',
  showScopeNote = true,
  linkTo = '/discover#activities',
  linkLabel = 'Explore all selected activity areas',
}) {
  const domains = domainIds
    ? domainIds.map((id) => SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS.find((domain) => domain.id === id)).filter(Boolean)
    : SOUTH_AFRICAN_HERITAGE_ACTIVITY_DOMAINS;
  const titleId = sectionId ? `${sectionId}-title` : undefined;

  return (
    <section
      id={sectionId}
      className={`heritage-activities-section ${compact ? 'is-compact' : 'is-full'}`}
      aria-labelledby={titleId}
    >
      <div className="container">
        <div className="heritage-activities-heading">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="display-lg" id={titleId}>{title}</h2>
          </div>
          <div className="heritage-activities-intro">
            <p>{intro}</p>
            {showScopeNote && <p className="heritage-activities-scope">{HERITAGE_ACTIVITY_SCOPE_NOTE}</p>}
          </div>
        </div>

        <div className="heritage-activities-grid">
          {domains.map((domain) => <ActivityCard key={domain.id} domain={domain} compact={compact} />)}
        </div>

        {linkTo && linkLabel && (
          <div className="heritage-activities-footer">
            <p>{compact ? 'Follow the sources, then keep exploring the full guide.' : 'These are entry points, not a complete inventory.'}</p>
            <Link to={linkTo}>{linkLabel} <span aria-hidden="true">↗</span></Link>
          </div>
        )}
      </div>
    </section>
  );
}
