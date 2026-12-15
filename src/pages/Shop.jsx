import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { PRODUCTS, CATEGORIES, CULTURES, CULTURE_LABELS, ERAS, ERA_LABELS, AUDIENCES, AUDIENCE_LABELS } from '../data/products.js';
import { CULTURE_NOTES, ERA_NOTES } from '../data/cultureNotes.js';

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name' },
];

function readMulti(params, key) {
  const values = params.getAll(key).filter((v) => v && v !== 'All');
  if (values.length === 1 && values[0].includes(',')) {
    return values[0].split(',').map((v) => v.trim()).filter((v) => v && v !== 'All');
  }
  return values;
}

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const resultsRef = useRef(null);

  const scrollToResults = ({ closeMobile = true } = {}) => {
    if (closeMobile) setMobileFiltersOpen(false);
    window.requestAnimationFrame(() => {
      const el = resultsRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 110;
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
    });
  };

  const culture = params.get('culture') || 'All';
  const category = params.get('category') || 'All'; // sub-category (single select, guided step after culture)
  const selectedEras = readMulti(params, 'era');
  const selectedAudiences = readMulti(params, 'audience');
  const q = params.get('q') || '';
  const sort = params.get('sort') || 'featured';
  const min = params.get('min') || '';
  const max = params.get('max') || '';
  const view = params.get('view') || 'all';

  const [searchInput, setSearchInput] = useState(q);
  useEffect(() => { setSearchInput(q); }, [q]);

  const setParam = (key, value, defaultValue = '') => {
    const next = new URLSearchParams(params);
    if (!value || value === defaultValue) next.delete(key);
    else next.set(key, value);
    // When culture changes, reset sub-category so the user picks a type that fits the selected culture.
    if (key === 'culture' && (value || 'All') !== culture) {
      next.delete('category');
    }
    setParams(next);
    scrollToResults();
  };

  const toggleMulti = (key, value, orderedList) => {
    const next = new URLSearchParams(params);
    if (value === 'All') {
      next.delete(key);
      setParams(next);
      scrollToResults();
      return;
    }
    const current = readMulti(next, key);
    const set = new Set(current);
    if (set.has(value)) set.delete(value);
    else set.add(value);
    next.delete(key);
    const ordered = (orderedList || Array.from(set)).filter((v) => set.has(v));
    // If orderedList wasn't provided, preserve insertion-ish order by filtering from set
    const finalList = orderedList ? ordered : Array.from(set);
    for (const v of finalList) next.append(key, v);
    setParams(next);
    // Keep mobile drawer open for multi-select so users can pick several.
    scrollToResults({ closeMobile: false });
  };

  const clearAll = () => {
    setParams({});
    scrollToResults();
  };

  const safeProducts = useMemo(() => PRODUCTS.filter(Boolean), []);

  const counts = useMemo(() => {
    const byCat = {};
    const byCulture = {};
    const byEra = {};
    const byAudience = {};
    for (const c of CATEGORIES) byCat[c] = 0;
    for (const c of CULTURES) byCulture[c] = 0;
    for (const e of ERAS) byEra[e] = 0;
    for (const a of AUDIENCES) byAudience[a] = 0;

    const matchesBase = (p, { skipCulture = false, skipEra = false, skipCategory = false, skipAudience = false } = {}) => {
      if (q.trim()) {
        const term = q.trim().toLowerCase();
        const hay = [p.name, p.description, p.category, p.culture, p.era, p.audience, ...(p.tags || [])].join(' ').toLowerCase();
        if (!hay.includes(term)) return false;
      }
      if (!skipCategory && category !== 'All' && p.category !== category) return false;
      if (!skipCulture && culture !== 'All' && p.culture !== culture) return false;
      if (!skipEra && selectedEras.length > 0 && !selectedEras.includes(p.era)) return false;
      if (!skipAudience && selectedAudiences.length > 0 && !selectedAudiences.includes(p.audience)) return false;
      if (view === 'new' && !(p.badge === 'New' || p.badge === 'Just Dropped')) return false;
      if (view === 'bestsellers' && !((p.badge && /best/i.test(p.badge)) || p.rating >= 4.8)) return false;
      const minN = parseFloat(min);
      const maxN = parseFloat(max);
      if (!Number.isNaN(minN) && min !== '' && p.price < minN) return false;
      if (!Number.isNaN(maxN) && max !== '' && p.price > maxN) return false;
      return true;
    };

    for (const p of safeProducts) {
      if (matchesBase(p, { skipCategory: true })) {
        byCat['All'] = (byCat['All'] || 0) + 1;
        byCat[p.category] = (byCat[p.category] || 0) + 1;
      }
      if (matchesBase(p, { skipCulture: true })) {
        byCulture['All'] = (byCulture['All'] || 0) + 1;
        byCulture[p.culture] = (byCulture[p.culture] || 0) + 1;
      }
      if (matchesBase(p, { skipEra: true })) {
        byEra['All'] = (byEra['All'] || 0) + 1;
        if (p.era) byEra[p.era] = (byEra[p.era] || 0) + 1;
      }
      if (matchesBase(p, { skipAudience: true })) {
        byAudience['All'] = (byAudience['All'] || 0) + 1;
        if (p.audience) byAudience[p.audience] = (byAudience[p.audience] || 0) + 1;
      }
    }
    return { byCat, byCulture, byEra, byAudience };
  }, [safeProducts, q, category, culture, selectedEras, selectedAudiences, min, max, view]);

  const filtered = useMemo(() => {
    let list = [...safeProducts];

    if (q.trim()) {
      const term = q.trim().toLowerCase();
      list = list.filter((p) => {
        const hay = [p.name, p.description, p.category, p.culture, p.era, p.audience, ...(p.tags || [])].join(' ').toLowerCase();
        return hay.includes(term);
      });
    }
    if (culture !== 'All') list = list.filter((p) => p.culture === culture);
    if (category !== 'All') list = list.filter((p) => p.category === category);
    if (selectedEras.length > 0) list = list.filter((p) => selectedEras.includes(p.era));
    if (selectedAudiences.length > 0) list = list.filter((p) => selectedAudiences.includes(p.audience));
    if (view === 'new') list = list.filter((p) => p.badge === 'New' || p.badge === 'Just Dropped');
    if (view === 'bestsellers') list = list.filter((p) => (p.badge && /best/i.test(p.badge)) || p.rating >= 4.8);
    const minN = parseFloat(min);
    const maxN = parseFloat(max);
    if (!Number.isNaN(minN) && min !== '') list = list.filter((p) => p.price >= minN);
    if (!Number.isNaN(maxN) && max !== '') list = list.filter((p) => p.price <= maxN);

    switch (sort) {
      case 'newest':
        list.sort((a, b) => (b.badge === 'New' ? 1 : 0) - (a.badge === 'New' ? 1 : 0) || (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating);
        break;
    }
    return list;
  }, [safeProducts, q, category, culture, selectedEras, selectedAudiences, min, max, sort, view]);

  const activeFilters = [];
  if (culture !== 'All') activeFilters.push({ key: 'culture', label: `Culture: ${CULTURE_LABELS[culture] || culture}`, def: 'All' });
  if (category !== 'All') activeFilters.push({ key: 'category', label: `Type: ${category}`, def: 'All' });
  for (const e of selectedEras) activeFilters.push({ key: 'era', value: e, label: `Era: ${ERA_LABELS[e] || e}`, def: 'All', multi: true });
  for (const a of selectedAudiences) activeFilters.push({ key: 'audience', value: a, label: `For: ${AUDIENCE_LABELS[a] || a}`, def: 'All', multi: true });
  if (q) activeFilters.push({ key: 'q', label: `Search: "${q}"`, def: '' });
  if (min) activeFilters.push({ key: 'min', label: `Min: R${min}`, def: '' });
  if (max) activeFilters.push({ key: 'max', label: `Max: R${max}`, def: '' });
  if (view !== 'all') activeFilters.push({ key: 'view', label: view === 'new' ? 'New arrivals' : 'Best sellers', def: 'all' });

  const onSearchSubmit = (e) => {
    e.preventDefault();
    setParam('q', searchInput.trim());
  };

  const pageTitle =
    culture !== 'All' ? (CULTURE_LABELS[culture] || culture)
    : category !== 'All' ? category
    : selectedEras.length === 1 ? (ERA_LABELS[selectedEras[0]] || selectedEras[0])
    : view === 'new' ? 'New Arrivals'
    : view === 'bestsellers' ? 'Best Sellers'
    : 'Shop All';

  const showGeneralGuide = culture === 'Culture Space';
  const cultureSelectedNeedsType = culture !== 'All' && category === 'All';

  // Category options sorted so available ones for the current selection come first, 0-count still visible.
  const sortedCategories = useMemo(() => {
    return [...CATEGORIES].sort((a, b) => {
      if (a === 'All') return -1;
      if (b === 'All') return 1;
      const ca = counts.byCat[a] || 0;
      const cb = counts.byCat[b] || 0;
      if (ca > 0 && cb === 0) return -1;
      if (ca === 0 && cb > 0) return 1;
      return CATEGORIES.indexOf(a) - CATEGORIES.indexOf(b);
    });
  }, [counts.byCat]);

  const sortedEras = useMemo(() => {
    return [...ERAS].sort((a, b) => {
      if (a === 'All') return -1;
      if (b === 'All') return 1;
      const ca = counts.byEra[a] || 0;
      const cb = counts.byEra[b] || 0;
      if (ca > 0 && cb === 0) return -1;
      if (ca === 0 && cb > 0) return 1;
      return ERAS.indexOf(a) - ERAS.indexOf(b);
    });
  }, [counts.byEra]);

  const sortedAudiences = useMemo(() => {
    return [...AUDIENCES].sort((a, b) => {
      if (a === 'All') return -1;
      if (b === 'All') return 1;
      const ca = counts.byAudience[a] || 0;
      const cb = counts.byAudience[b] || 0;
      if (ca > 0 && cb === 0) return -1;
      if (ca === 0 && cb > 0) return 1;
      return AUDIENCES.indexOf(a) - AUDIENCES.indexOf(b);
    });
  }, [counts.byAudience]);

  const cultureCategoryCards = useMemo(() => {
    return CATEGORIES.filter((c) => c !== 'All').map((c) => ({ name: c, count: counts.byCat[c] || 0 }));
  }, [counts.byCat]);

  const removeFilter = (f) => {
    if (f.multi) {
      toggleMulti(f.key, f.value, f.key === 'era' ? ERAS : AUDIENCES);
      return;
    }
    setParam(f.key, f.def);
  };

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Shop</span>
            {culture !== 'All' && <><span className="breadcrumb-sep">/</span><span>{CULTURE_LABELS[culture] || culture}</span></>}
            {category !== 'All' && <><span className="breadcrumb-sep">/</span><span>{category}</span></>}
          </div>
          <div className="page-hero-inner">
            <div>
              <p className="eyebrow">The Culture Space Shop</p>
              <h1 className="display-lg">{pageTitle}</h1>
              <p className="lead">
                Shop the easy way: choose a <strong style={{color:'var(--ink)'}}>Culture / Language</strong> first, then pick a <strong style={{color:'var(--ink)'}}>Product type</strong> (Clothing, Beadwork, Art, Footwear, etc.). After that, refine by <strong style={{color:'var(--ink)'}}>Era</strong> and <strong style={{color:'var(--ink)'}}>Who it's for</strong> — you can select more than one.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="shop-layout">
          <aside className={`shop-sidebar ${mobileFiltersOpen ? 'open' : ''}`} aria-label="Filters">
            <div className="filter-block">
              <div className="filter-title">Search</div>
              <form onSubmit={onSearchSubmit} style={{ display: 'flex', gap: 8 }}>
                <input
                  className="price-input"
                  type="search"
                  placeholder="Search products..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  aria-label="Search products"
                />
                <button type="submit" className="btn btn-primary btn-sm" style={{ padding: '10px 14px' }}>Go</button>
              </form>
            </div>

            <div className="filter-block">
              <div className="filter-title">1. Culture / Language</div>
              <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 12, lineHeight: 1.7 }}>Start here. Pick a culture/language, or choose Culture Space (General).</p>
              <ul className="filter-list">
                {CULTURES.map((c) => {
                  const count = counts.byCulture[c] || 0;
                  const isEmpty = c !== 'All' && count === 0;
                  return (
                    <li key={c}>
                      <button
                        className={`filter-option ${culture === c ? 'active' : ''} ${isEmpty ? 'is-empty' : ''}`}
                        onClick={() => setParam('culture', c, 'All')}
                        style={isEmpty ? { opacity: 0.72 } : undefined}
                      >
                        <span className="filter-radio" aria-hidden="true" />
                        <span style={{ flex: 1 }}>{CULTURE_LABELS[c] || c}</span>
                        <span className="filter-count" style={isEmpty ? { opacity: 0.75 } : undefined}>{count}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {culture === 'All' ? (
              <>
                <div className="filter-block">
                  <div className="filter-title">2. Product type (sub-category)</div>
                  <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 12, lineHeight: 1.7 }}>
                    Pick a type (Clothing, Footwear, Beadwork, Art, etc.). Tip: choose a culture first for the easiest browsing.
                  </p>
                  <ul className="filter-list">
                    {sortedCategories.map((c) => {
                      const isAll = c === 'All';
                      const isActive = category === c;
                      const count = counts.byCat[c] || 0;
                      const isEmpty = !isAll && count === 0;
                      return (
                        <li key={c}>
                          <button
                            className={`filter-option ${isActive ? 'active' : ''} ${isEmpty ? 'is-empty' : ''}`}
                            onClick={() => setParam('category', c, 'All')}
                            aria-pressed={isActive}
                            title={isEmpty ? `${c} has no items for the current selection (0)` : `${c} (${count})`}
                            style={isEmpty ? { opacity: 0.72 } : undefined}
                          >
                            <span className="filter-radio" aria-hidden="true" />
                            <span style={{ flex: 1 }}>{c === 'All' ? 'All types' : c}</span>
                            <span className="filter-count" style={isEmpty ? { opacity: 0.75 } : undefined}>{count}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="filter-block">
                  <div className="filter-title">3. Era / Decade <span style={{ fontSize: 11, color: 'var(--ink-muted)', fontWeight: 500 }}>(multi-select)</span></div>
                  <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 12, lineHeight: 1.7 }}>Select one or more eras.</p>
                  <ul className="filter-list">
                    {sortedEras.map((e) => {
                      const isAll = e === 'All';
                      const isActive = isAll ? selectedEras.length === 0 : selectedEras.includes(e);
                      const count = counts.byEra[e] || 0;
                      const isEmpty = !isAll && count === 0;
                      return (
                        <li key={e}>
                          <button
                            className={`filter-option ${isActive ? 'active' : ''} ${isEmpty ? 'is-empty' : ''}`}
                            onClick={() => toggleMulti('era', e, ERAS)}
                            aria-pressed={isActive}
                            title={isEmpty ? `${ERA_LABELS[e] || e} has no items for the current selection (0)` : `${ERA_LABELS[e] || e} (${count})`}
                            style={isEmpty ? { opacity: 0.72 } : undefined}
                          >
                            <span className={isAll ? 'filter-radio' : 'filter-check'} aria-hidden="true" style={!isAll ? {
                              width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${isActive ? 'var(--terracotta)' : '#CFC7BB'}`,
                              background: isActive ? 'var(--terracotta)' : 'transparent', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                              flex: '0 0 16px', color: '#fff', fontSize: 10, lineHeight: 1
                            } : undefined}>{!isAll && isActive ? '✓' : null}</span>
                            <span style={{ flex: 1 }}>{ERA_LABELS[e] || e}</span>
                            <span className="filter-count" style={isEmpty ? { opacity: 0.75 } : undefined}>{count}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="filter-block">
                  <div className="filter-title">4. For Who <span style={{ fontSize: 11, color: 'var(--ink-muted)', fontWeight: 500 }}>(multi-select)</span></div>
                  <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 12, lineHeight: 1.7 }}>Select one or more.</p>
                  <ul className="filter-list">
                    {sortedAudiences.map((a) => {
                      const isAll = a === 'All';
                      const isActive = isAll ? selectedAudiences.length === 0 : selectedAudiences.includes(a);
                      const count = counts.byAudience[a] || 0;
                      const isEmpty = !isAll && count === 0;
                      return (
                        <li key={a}>
                          <button
                            className={`filter-option ${isActive ? 'active' : ''} ${isEmpty ? 'is-empty' : ''}`}
                            onClick={() => toggleMulti('audience', a, AUDIENCES)}
                            aria-pressed={isActive}
                            title={isEmpty ? `${AUDIENCE_LABELS[a] || a} has no items for the current selection (0)` : `${AUDIENCE_LABELS[a] || a} (${count})`}
                            style={isEmpty ? { opacity: 0.72 } : undefined}
                          >
                            <span className={isAll ? 'filter-radio' : 'filter-check'} aria-hidden="true" style={!isAll ? {
                              width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${isActive ? 'var(--terracotta)' : '#CFC7BB'}`,
                              background: isActive ? 'var(--terracotta)' : 'transparent', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                              flex: '0 0 16px', color: '#fff', fontSize: 10, lineHeight: 1
                            } : undefined}>{!isAll && isActive ? '✓' : null}</span>
                            <span style={{ flex: 1 }}>{AUDIENCE_LABELS[a] || a}</span>
                            <span className="filter-count" style={isEmpty ? { opacity: 0.75 } : undefined}>{count}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </>
            ) : (
              <div className="filter-block" style={{ border: '1px solid rgba(199,91,57,0.25)', background: '#FFF9F6', padding: 14, borderRadius: 4 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
                  <div className="filter-title" style={{ margin: 0 }}>In {CULTURE_LABELS[culture] || culture}</div>
                  <span style={{ fontSize: 11, color: 'var(--terracotta)', fontWeight: 700 }}>{counts.byCulture[culture] || 0} items</span>
                </div>
                <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 14, lineHeight: 1.7 }}>
                  Choose a product type first, then refine by era and who it's for.
                </p>

                <div style={{ marginBottom: 18 }}>
                  <div className="filter-title" style={{ fontSize: 12 }}>2. Product type (sub-category) <span style={{ color: 'var(--terracotta)', fontWeight: 700 }}>— choose one</span></div>
                  <ul className="filter-list">
                    {sortedCategories.filter((c) => c === 'All' || (counts.byCat[c] || 0) > 0 || category === c).map((c) => {
                      const isAll = c === 'All';
                      const isActive = category === c;
                      const count = counts.byCat[c] || 0;
                      const isEmpty = !isAll && count === 0;
                      return (
                        <li key={c}>
                          <button
                            className={`filter-option ${isActive ? 'active' : ''} ${isEmpty ? 'is-empty' : ''}`}
                            onClick={() => setParam('category', c, 'All')}
                            aria-pressed={isActive}
                            title={isEmpty ? `${c} has no items for this culture (0)` : `${c} (${count})`}
                            style={isEmpty ? { opacity: 0.72 } : undefined}
                          >
                            <span className="filter-radio" aria-hidden="true" />
                            <span style={{ flex: 1 }}>{c === 'All' ? 'All types' : c}</span>
                            <span className="filter-count" style={isEmpty ? { opacity: 0.75 } : undefined}>{count}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div style={{ marginBottom: 18 }}>
                  <div className="filter-title" style={{ fontSize: 12 }}>3. Era / Decade <span style={{ fontSize: 11, color: 'var(--ink-muted)', fontWeight: 500 }}>(multi-select)</span></div>
                  <ul className="filter-list">
                    {sortedEras.filter((e) => e === 'All' || (counts.byEra[e] || 0) > 0 || selectedEras.includes(e)).map((e) => {
                      const isAll = e === 'All';
                      const isActive = isAll ? selectedEras.length === 0 : selectedEras.includes(e);
                      const count = counts.byEra[e] || 0;
                      return (
                        <li key={e}>
                          <button
                            className={`filter-option ${isActive ? 'active' : ''}`}
                            onClick={() => toggleMulti('era', e, ERAS)}
                            aria-pressed={isActive}
                            title={`${ERA_LABELS[e] || e} (${count})`}
                          >
                            <span className={isAll ? 'filter-radio' : 'filter-check'} aria-hidden="true" style={!isAll ? {
                              width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${isActive ? 'var(--terracotta)' : '#CFC7BB'}`,
                              background: isActive ? 'var(--terracotta)' : 'transparent', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                              flex: '0 0 16px', color: '#fff', fontSize: 10, lineHeight: 1
                            } : undefined}>{!isAll && isActive ? '✓' : null}</span>
                            <span style={{ flex: 1 }}>{ERA_LABELS[e] || e}</span>
                            <span className="filter-count">{count}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                  {selectedEras.length > 0 && (
                    <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 10, lineHeight: 1.6 }}>
                      {selectedEras.length} era{selectedEras.length === 1 ? '' : 's'} selected.
                    </p>
                  )}
                </div>

                <div>
                  <div className="filter-title" style={{ fontSize: 12 }}>4. For Who <span style={{ fontSize: 11, color: 'var(--ink-muted)', fontWeight: 500 }}>(multi-select)</span></div>
                  <ul className="filter-list">
                    {sortedAudiences.filter((a) => a === 'All' || (counts.byAudience[a] || 0) > 0 || selectedAudiences.includes(a)).map((a) => {
                      const isAll = a === 'All';
                      const isActive = isAll ? selectedAudiences.length === 0 : selectedAudiences.includes(a);
                      const count = counts.byAudience[a] || 0;
                      return (
                        <li key={a}>
                          <button
                            className={`filter-option ${isActive ? 'active' : ''}`}
                            onClick={() => toggleMulti('audience', a, AUDIENCES)}
                            aria-pressed={isActive}
                            title={`${AUDIENCE_LABELS[a] || a} (${count})`}
                          >
                            <span className={isAll ? 'filter-radio' : 'filter-check'} aria-hidden="true" style={!isAll ? {
                              width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${isActive ? 'var(--terracotta)' : '#CFC7BB'}`,
                              background: isActive ? 'var(--terracotta)' : 'transparent', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                              flex: '0 0 16px', color: '#fff', fontSize: 10, lineHeight: 1
                            } : undefined}>{!isAll && isActive ? '✓' : null}</span>
                            <span style={{ flex: 1 }}>{AUDIENCE_LABELS[a] || a}</span>
                            <span className="filter-count">{count}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                  {selectedAudiences.length > 0 && (
                    <p style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 10, lineHeight: 1.6 }}>
                      {selectedAudiences.length} option{selectedAudiences.length === 1 ? '' : 's'} selected.
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="filter-block">
              <div className="filter-title">Price (ZAR)</div>
              <div className="price-inputs">
                <input
                  className="price-input"
                  type="number"
                  min="0"
                  placeholder="Min"
                  value={min}
                  onChange={(e) => setParam('min', e.target.value)}
                  aria-label="Minimum price"
                />
                <span style={{ color: '#9A9288' }}>–</span>
                <input
                  className="price-input"
                  type="number"
                  min="0"
                  placeholder="Max"
                  value={max}
                  onChange={(e) => setParam('max', e.target.value)}
                  aria-label="Maximum price"
                />
              </div>
            </div>

            <div className="filter-block">
              <div className="filter-title">Quick Browse</div>
              <ul className="filter-list">
                {[
                  { value: 'all', label: 'All products' },
                  { value: 'new', label: 'New arrivals' },
                  { value: 'bestsellers', label: 'Best sellers' },
                ].map((opt) => (
                  <li key={opt.value}>
                    <button
                      className={`filter-option ${view === opt.value ? 'active' : ''}`}
                      onClick={() => setParam('view', opt.value, 'all')}
                    >
                      <span className="filter-radio" aria-hidden="true" />
                      {opt.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {activeFilters.length > 0 && (
              <button className="filter-clear" onClick={clearAll}>Clear all filters</button>
            )}
            <button
              type="button"
              className="btn btn-primary btn-sm filter-toggle-mobile"
              style={{ width: '100%', marginTop: 12, justifyContent: 'center' }}
              onClick={() => { setMobileFiltersOpen(false); scrollToResults(); }}
            >
              View {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
            </button>
          </aside>

          <div className="shop-main" ref={resultsRef}>
            <div className="shop-toolbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <button className="filter-toggle-mobile" onClick={() => setMobileFiltersOpen((v) => !v)} aria-expanded={mobileFiltersOpen}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>
                  {mobileFiltersOpen ? 'Hide filters' : `Show filters${activeFilters.length ? ` (${activeFilters.length})` : ''}`}
                </button>
                <div>
                  <p className="shop-count" style={{ margin: 0 }}>{filtered.length} {filtered.length === 1 ? 'product' : 'products'}</p>
                  <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--ink-muted)' }}>
                    {activeFilters.length > 0 ? 'Showing results for your selected filters.' : 'Showing all products. Use filters to narrow down.'}
                  </p>
                </div>
              </div>
              <div className="shop-toolbar-right">
                <label htmlFor="sort" style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Sort by</label>
                <select id="sort" className="sort-select" value={sort} onChange={(e) => setParam('sort', e.target.value, 'featured')}>
                  {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
            </div>

            {activeFilters.length > 0 && (
              <div className="active-filters">
                {activeFilters.map((f) => (
                  <span className="filter-pill" key={`${f.key}-${f.value || 'single'}`}>
                    {f.label}
                    <button aria-label={`Remove ${f.label}`} onClick={() => removeFilter(f)} >×</button>
                  </span>
                ))}
                <button className="filter-pill" onClick={clearAll} style={{ background: 'transparent', cursor: 'pointer' }}>Clear all</button>
              </div>
            )}

            {culture !== 'All' && CULTURE_NOTES[culture] && (
              <div style={{ background: '#FBF8F3', border: '1px solid rgba(26,22,18,0.1)', borderRadius: 2, padding: '18px 20px', marginBottom: 22, fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.8 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span aria-hidden="true" style={{ color: 'var(--clay)', marginTop: 2, flexShrink: 0 }}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 7a5.5 5.5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9z"/></svg>
                  </span>
                  <div>
                    <strong style={{ color: 'var(--ink)', display: 'block', marginBottom: 4 }}>{CULTURE_LABELS[culture] || culture}</strong>
                    <span>{CULTURE_NOTES[culture]}</span>
                  </div>
                </div>
              </div>
            )}

            {cultureSelectedNeedsType && (
              <div style={{ background: '#FFF9F6', border: '1px solid rgba(199,91,57,0.28)', borderRadius: 2, padding: '20px 20px', marginBottom: 22 }}>
                <p className="eyebrow" style={{ marginBottom: 8 }}>Step 2</p>
                <h3 style={{ margin: '0 0 8px', fontSize: 22, lineHeight: 1.2 }}>Choose a product type for {CULTURE_LABELS[culture] || culture}</h3>
                <p style={{ margin: '0 0 16px', fontSize: 14, color: 'var(--ink-muted)', lineHeight: 1.7 }}>
                  Pick a sub-category below to see the right items. Counts show what is available now (0 means nothing in that type for this selection).
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {cultureCategoryCards.filter((c) => c.count > 0).map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setParam('category', c.name, 'All')}
                      style={{
                        border: '1px solid rgba(199,91,57,0.35)',
                        background: '#FFFFFF',
                        color: 'var(--ink)',
                        borderRadius: 999,
                        padding: '10px 14px',
                        fontSize: 13,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                      }}
                      title={`Show ${c.name}`}
                    >
                      <span>{c.name}</span>
                      <span style={{ fontSize: 11, background: 'rgba(199,91,57,0.1)', color: 'var(--terracotta)', padding: '2px 7px', borderRadius: 999, minWidth: 22, textAlign: 'center' }}>{c.count}</span>
                    </button>
                  ))}
                </div>
                {cultureCategoryCards.some((c) => c.count === 0) && (
                  <p style={{ margin: '12px 0 0', fontSize: 12, color: 'var(--ink-muted)' }}>
                    Types with no items for this culture are hidden.
                  </p>
                )}
              </div>
            )}

            {selectedEras.length > 0 && (
              <div style={{ background: '#FBF8F3', border: '1px solid rgba(26,22,18,0.1)', borderRadius: 2, padding: '16px 20px', marginBottom: 22, fontSize: 14, color: 'var(--ink-soft)', lineHeight: 1.8 }}>
                <strong style={{ color: 'var(--ink)' }}>Era focus: </strong>
                {selectedEras.map((e) => ERA_LABELS[e] || e).join(', ')}
                {selectedEras.length === 1 && ERA_NOTES[selectedEras[0]] ? <span style={{ display: 'block', marginTop: 6 }}>{ERA_NOTES[selectedEras[0]]}</span> : null}
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="shop-empty">
                <h3>Nothing found</h3>
                <p>Try a different filter. You can also clear filters to see everything.</p>
                <button className="btn btn-primary" onClick={clearAll}>Clear filters</button>
              </div>
            ) : (
              <div className="product-grid">
                {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
