import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { searchCultureSpace } from '../data/site-search.js';

export default function Search() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const [input, setInput] = useState(query);
  const { total, groups } = searchCultureSpace(query);

  useEffect(() => setInput(query), [query]);

  const submitSearch = (event) => {
    event.preventDefault();
    const nextQuery = input.trim();
    setParams(nextQuery ? { q: nextQuery } : {});
  };

  return (
    <>
      <section className="page-hero site-search-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Search Culture Space</span>
          </div>
          <p className="eyebrow">A search across the platform</p>
          <h1 className="display-lg">Find a story, language, place or piece.</h1>
          <p className="lead">Search Discover’s selected South African heritage and activity topics, Learn’s language starters, Watch, the Journal and the Shop together.</p>
          <form className="site-search-form" onSubmit={submitSearch} role="search">
            <input
              id="site-search-input"
              type="search"
              aria-label="Search all Culture Space content"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Try a place, language, music style or product"
              autoComplete="off"
            />
            <button className="btn btn-primary" type="submit">Search</button>
          </form>
        </div>
      </section>

      <section className="section site-search-results-section" aria-live="polite">
        <div className="container">
          {!query ? (
            <div className="site-search-empty">
              <p className="eyebrow">Start anywhere</p>
              <h2 className="display-md">What are you curious about?</h2>
              <p>Try a province, a movement such as Pantsula, a language such as isiZulu, a music style, a landmark or a product name.</p>
              <div className="site-search-shortcuts">
                <Link to="/discover">Explore selected heritage &amp; activities</Link>
                <Link to="/learn">Choose a language</Link>
                <Link to="/tv">Browse the watchlist</Link>
                <Link to="/shop?view=archive">Browse the heritage archive</Link>
              </div>
            </div>
          ) : total === 0 ? (
            <div className="site-search-empty">
              <p className="eyebrow">No exact matches</p>
              <h2 className="display-md">Try a shorter or different search.</h2>
              <p>We searched the guide, language starters, credited videos, Journal and product catalogue for “{query}”.</p>
              <div className="site-search-shortcuts">
                <Link to="/discover">Open Discover</Link>
                <Link to="/stories">Read the Journal</Link>
                <Link to="/shop">Browse all products</Link>
              </div>
            </div>
          ) : (
            <>
              <div className="site-search-summary">
                <div>
                  <p className="eyebrow">Search results</p>
                  <h2 className="display-md">{total} {total === 1 ? 'starting point' : 'starting points'} for “{query}”</h2>
                </div>
                <p>Results link to the relevant Culture Space page; external works remain credited to their publishers.</p>
              </div>
              <div className="site-search-groups">
                {groups.map((group) => (
                  <section className="site-search-group" key={group.name} aria-labelledby={`search-group-${group.name.toLowerCase()}`}>
                    <div className="site-search-group-heading">
                      <h3 id={`search-group-${group.name.toLowerCase()}`}>{group.name}</h3>
                      <span>{group.results.length} shown</span>
                    </div>
                    <div className="site-search-grid">
                      {group.results.map((result) => (
                        <Link className="site-search-card" key={result.id} to={result.href}>
                          <span className="site-search-type">{result.type}</span>
                          <h4>{result.title}</h4>
                          {result.subtitle && <span className="site-search-subtitle">{result.subtitle}</span>}
                          <p>{result.summary}</p>
                          <span className="site-search-open">Open {group.name.toLowerCase()} result <span aria-hidden="true">↗</span></span>
                        </Link>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
