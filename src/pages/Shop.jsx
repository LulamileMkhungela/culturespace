import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import {
  PRODUCTS,
  BRANDS,
  CATEGORIES,
  CULTURES,
  CULTURE_LABELS,
  ERA_LABELS,
  AUDIENCES,
  AUDIENCE_FILTER_LABELS,
  getAudienceCategory,
} from '../data/products.js';
import {
  CATEGORY_GROUPS,
  DEFAULT_SHOP_YEAR,
  SHOP_YEAR_OPTIONS,
  getCategoryGroupForCategory,
  getProductCategoryGroup,
  SPORT_LEAGUES,
  SPORT_TEAMS,
  SPORT_TYPES,
  getProductSportType,
  getProductLeagues,
  getProductTeams,
  matchesProductFilters,
} from '../data/catalog-facets.js';
import { SPORT_SEASON_COMPETITIONS, getSportSeasonCompetitions } from '../data/sport-seasons.js';
import {
  CULTURAL_TIMELINE_OPTIONS,
  CULTURE_SPACE_SUBCATEGORIES,
  getCultureSpaceSubcategory,
  getCulturalTimelineOption,
} from '../data/culture-space-subcategories.js';

const SPORT_LABELS = { Football: 'Football / Soccer' };
const isYearSelection = (value) => SHOP_YEAR_OPTIONS.includes(value)
  || CULTURAL_TIMELINE_OPTIONS.some((option) => option.value === value);
const timeSelectionLabel = (value) => getCulturalTimelineOption(value)?.label || value;

function getSearchCategorySuggestions(query) {
  const term = String(query || '').trim().toLocaleLowerCase();
  if (!term) return [];
  const matches = (values) => values.some((value) => String(value || '').toLocaleLowerCase().includes(term));
  const suggestions = [
    ...CULTURE_SPACE_SUBCATEGORIES.map((subcategory) => ({
      key: `culture-subcategory:${subcategory.id}`,
      type: 'Culture Space subcategory',
      label: subcategory.label,
      terms: [subcategory.label, ...subcategory.aliases, ...subcategory.tags],
      kind: 'cultureSubcategory',
      value: subcategory.id,
    })),
    ...CULTURE_SPACE_SUBCATEGORIES.flatMap((subcategory) => subcategory.timeline.map((period) => ({
      key: `culture-period:${period.value}`,
      type: 'Cultural period',
      label: period.label,
      terms: [period.label, subcategory.label, ...subcategory.aliases],
      kind: 'culturePeriod',
      value: period.value,
    }))),
    ...CULTURES.filter((culture) => culture !== 'All').map((culture) => ({
      key: `culture:${culture}`,
      type: 'Catalogue browse tag',
      label: CULTURE_LABELS[culture] || culture,
      terms: [culture, CULTURE_LABELS[culture] || culture],
      kind: 'culture',
      value: culture,
    })),
    ...CATEGORY_GROUPS.map((group) => ({
      key: `category-group:${group.id}`,
      type: 'Product group',
      label: group.label,
      terms: [group.label],
      kind: 'categoryGroup',
      value: group.id,
    })),
    ...CATEGORIES.filter((category) => category !== 'All').map((category) => ({
      key: `category:${category}`,
      type: 'Product category',
      label: category,
      terms: [category],
      kind: 'category',
      value: category,
    })),
  ];
  return suggestions.filter((suggestion) => matches(suggestion.terms)).slice(0, 6);
}

function readMulti(params, key) {
  const values = params.getAll(key).filter((value) => value && value !== 'All');
  if (values.length === 1 && values[0].includes(',')) {
    return values[0].split(',').map((value) => value.trim()).filter((value) => value && value !== 'All');
  }
  return values;
}

function countFor(counts, facet, key) {
  return counts[facet]?.[key] || 0;
}

function facetCountLabel(counts, currentFacet, key) {
  return String(countFor(counts, currentFacet, key));
}

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(params.get('q') || '');
  const resultsRef = useRef(null);

  const requestedCulture = params.get('culture') || 'All';
  const category = params.get('category') || 'All';
  const requestedCategoryGroup = params.get('categoryGroup') || 'All';
  const categoryGroupForCategory = getCategoryGroupForCategory(category);
  const categoryGroup = categoryGroupForCategory
    || (CATEGORY_GROUPS.some((group) => group.id === requestedCategoryGroup) ? requestedCategoryGroup : 'All');
  const brand = params.get('brand') || 'All';
  // Calendar year and historical period are a single, mutually exclusive time choice.
  // Numeric years browse matching cultural eras. A category destination shows all
  // of that category by default; an explicitly selected year remains respected.
  const requestedYear = params.get('year');
  const hasCategorySelection = category !== 'All' || categoryGroup !== 'All';
  const selectedYear = params.has('year')
    ? requestedYear === 'All'
      ? 'All'
      : isYearSelection(requestedYear) ? requestedYear : DEFAULT_SHOP_YEAR
    : params.has('era') || hasCategorySelection ? 'All' : DEFAULT_SHOP_YEAR;
  const selectedEra = selectedYear === 'All' ? readMulti(params, 'era').slice(-1)[0] || 'All' : 'All';
  const selectedTimeline = getCulturalTimelineOption(selectedYear);
  const culture = requestedCulture === 'All' && selectedTimeline ? 'Culture Space' : requestedCulture;
  const selectedCultureSubcategory = params.get('cultureSubcategory') || selectedTimeline?.subcategoryId || 'All';
  const selectedCultureSubcategoryInfo = getCultureSpaceSubcategory(selectedCultureSubcategory);
  const selectedTimelineSubcategory = selectedTimeline
    ? getCultureSpaceSubcategory(selectedTimeline.subcategoryId)
    : null;
  const selectedTimeLabel = selectedYear === 'All' ? 'All years' : timeSelectionLabel(selectedYear);
  const selectedTimeIsExactYear = SHOP_YEAR_OPTIONS.includes(selectedYear);
  const selectedSport = params.get('sport') || 'All';
  const selectedLeague = params.get('league') || 'All';
  const selectedTeam = params.get('team') || 'All';
  const selectedAudience = readMulti(params, 'audience').slice(-1)[0] || 'All';
  const q = params.get('q') || '';
  const view = params.get('view') || 'all';
  const archiveListingView = view === 'archive' || brand !== 'All';
  const min = archiveListingView ? '' : params.get('min') || '';
  const max = archiveListingView ? '' : params.get('max') || '';

  const productFilters = useMemo(() => ({
    q,
    culture,
    cultureSubcategory: selectedCultureSubcategory,
    categoryGroup,
    category,
    brand,
    era: selectedEra,
    year: selectedYear,
    audience: selectedAudience,
    view,
    min,
    max,
    sportType: selectedSport,
    league: selectedLeague,
    team: selectedTeam,
  }), [q, culture, selectedCultureSubcategory, categoryGroup, category, brand, selectedEra, selectedYear, selectedAudience, view, min, max, selectedSport, selectedLeague, selectedTeam]);

  useEffect(() => { setSearchInput(q); }, [q]);
  useEffect(() => {
    const requestedYear = params.get('year');
    if (params.has('year') && requestedYear !== 'All' && !isYearSelection(requestedYear)) {
      const next = new URLSearchParams(params);
      next.set('year', DEFAULT_SHOP_YEAR);
      next.delete('era');
      setParams(next, { replace: true });
      return;
    }
    if (selectedYear === 'All' || !params.has('era')) return;
    const next = new URLSearchParams(params);
    next.delete('era');
    setParams(next, { replace: true });
  }, [params, selectedYear, setParams]);

  useEffect(() => {
    const correctGroup = getCategoryGroupForCategory(category);
    if (!correctGroup || params.get('categoryGroup') === correctGroup) return;
    const next = new URLSearchParams(params);
    next.set('categoryGroup', correctGroup);
    setParams(next, { replace: true });
  }, [category, params, setParams]);

  const scrollToResults = ({ closeMobile = true } = {}) => {
    if (closeMobile) setMobileFiltersOpen(false);
    window.requestAnimationFrame(() => {
      const element = resultsRef.current;
      if (!element) return;
      const top = element.getBoundingClientRect().top + window.scrollY - 110;
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  };

  const setTimeFacet = (key, value = 'All') => {
    const next = new URLSearchParams(params);
    next.delete('year');
    next.delete('era');
    if (value && value !== 'All') next.set(key, value);
    else next.set('year', 'All');

    const timeline = key === 'year' ? getCulturalTimelineOption(value) : null;
    if (timeline) {
      next.set('culture', 'Culture Space');
      next.set('cultureSubcategory', timeline.subcategoryId);
      next.delete('categoryGroup');
      next.delete('category');
    }
    setParams(next);
    scrollToResults();
  };

  const setCategoryGroup = (groupId = 'All') => {
    const next = new URLSearchParams(params);
    next.delete('category');
    next.delete('categoryGroup');
    if (groupId && groupId !== 'All') next.set('categoryGroup', groupId);
    setParams(next);
    scrollToResults();
  };

  const setParam = (key, value, defaultValue = '') => {
    if (key === 'year' || key === 'era') {
      setTimeFacet(key, value || 'All');
      return;
    }
    if (key === 'categoryGroup') {
      setCategoryGroup(value || 'All');
      return;
    }
    if (key === 'cultureSubcategory') {
      const next = new URLSearchParams(params);
      if (!value || value === 'All') next.delete('cultureSubcategory');
      else {
        next.set('culture', 'Culture Space');
        next.set('cultureSubcategory', value);
        next.delete('categoryGroup');
        next.delete('category');
      }
      setParams(next);
      scrollToResults();
      return;
    }
    const next = new URLSearchParams(params);
    if (!value || value === defaultValue) next.delete(key);
    else next.set(key, value);

    // A culture switch restarts category browsing, while retaining the apparel focus of Men/Women/Kids.
    if (key === 'culture' && (value || 'All') !== culture) {
      next.delete('cultureSubcategory');
      next.delete('category');
      next.delete('categoryGroup');
      const audienceCategory = getAudienceCategory('All', readMulti(next, 'audience'));
      if (audienceCategory !== 'All') {
        next.set('category', audienceCategory);
        const group = getCategoryGroupForCategory(audienceCategory);
        if (group) next.set('categoryGroup', group);
      }
    }
    if (key === 'category' && value && value !== 'All') {
      const group = getCategoryGroupForCategory(value);
      if (group) next.set('categoryGroup', group);
    }
    if (key === 'view' && value !== 'sport') {
      next.delete('sport');
      next.delete('league');
      next.delete('team');
    }
    if ((key === 'brand' && value && value !== 'All') || (key === 'view' && value === 'archive')) {
      next.delete('min');
      next.delete('max');
    }

    setParams(next);
    scrollToResults();
  };

  const setAudience = (audience) => {
    const next = new URLSearchParams(params);
    next.delete('audience');
    if (audience !== 'All') next.set('audience', audience);

    const audienceCategory = categoryGroup !== 'All' && category === 'All'
      ? 'All'
      : getAudienceCategory(category, audience === 'All' ? [] : [audience]);
    if (audienceCategory !== category) {
      if (audienceCategory === 'All') {
        next.delete('category');
        next.delete('categoryGroup');
      } else {
        next.set('category', audienceCategory);
        const group = getCategoryGroupForCategory(audienceCategory);
        if (group) next.set('categoryGroup', group);
      }
    }

    setParams(next);
    scrollToResults({ closeMobile: false });
  };

  const setSportFacet = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'All') next.delete(key);
    else next.set(key, value);
    if (key === 'sport') {
      next.delete('league');
      next.delete('team');
      next.set('view', 'sport');
    } else if (key === 'league') {
      next.delete('team');
      next.set('view', 'sport');
    } else if (key === 'team' && value && value !== 'All') {
      // Team merchandise may have an explicit team link but no league tag.
      // Selecting a team therefore replaces the optional league/roster filter.
      next.delete('league');
    }
    setParams(next);
    scrollToResults({ closeMobile: false });
  };

  const applySearchCategory = (suggestion) => {
    const next = new URLSearchParams(params);
    next.delete('q');

    if (suggestion.kind === 'cultureSubcategory') {
      next.set('culture', 'Culture Space');
      next.set('cultureSubcategory', suggestion.value);
      next.delete('categoryGroup');
      next.delete('category');
    } else if (suggestion.kind === 'culturePeriod') {
      const timeline = getCulturalTimelineOption(suggestion.value);
      next.set('year', suggestion.value);
      next.delete('era');
      if (timeline) {
        next.set('culture', 'Culture Space');
        next.set('cultureSubcategory', timeline.subcategoryId);
        next.delete('categoryGroup');
        next.delete('category');
      }
    } else if (suggestion.kind === 'culture') {
      next.set('culture', suggestion.value);
      next.delete('cultureSubcategory');
      next.delete('categoryGroup');
      next.delete('category');
      const audienceCategory = getAudienceCategory('All', readMulti(next, 'audience'));
      if (audienceCategory !== 'All') {
        next.set('category', audienceCategory);
        const group = getCategoryGroupForCategory(audienceCategory);
        if (group) next.set('categoryGroup', group);
      }
    } else if (suggestion.kind === 'categoryGroup') {
      next.set('categoryGroup', suggestion.value);
      next.delete('category');
      next.delete('cultureSubcategory');
    } else if (suggestion.kind === 'category') {
      next.set('category', suggestion.value);
      next.delete('cultureSubcategory');
      const group = getCategoryGroupForCategory(suggestion.value);
      if (group) next.set('categoryGroup', group);
    }

    setSearchInput('');
    setParams(next);
    scrollToResults();
  };

  const clearAll = () => {
    setSearchInput('');
    setParams({});
    scrollToResults();
  };

  const safeProducts = useMemo(() => PRODUCTS.filter(Boolean), []);
  // Season membership is reference-only. Sport results still require explicit
  // product-year and sport/team/competition metadata.
  const seasonCompetitions = useMemo(
    () => getSportSeasonCompetitions(selectedSport, selectedTimeIsExactYear ? selectedYear : 'All'),
    [selectedSport, selectedYear, selectedTimeIsExactYear],
  );
  const selectedSeasonCompetition = seasonCompetitions.find((entry) => entry.competition === selectedLeague) || null;

  // Facet counts use the same strict intersection predicate as the result list.
  // Each facet's own selection is skipped while counting its alternatives.
  const counts = useMemo(() => {
    const byCat = Object.fromEntries(CATEGORIES.map((value) => [value, 0]));
    const byCatAcrossTime = Object.fromEntries(CATEGORIES.map((value) => [value, 0]));
    const byCategoryGroup = { All: 0, ...Object.fromEntries(CATEGORY_GROUPS.map((group) => [group.id, 0])) };
    const byCategoryGroupAcrossTime = { All: 0, ...Object.fromEntries(CATEGORY_GROUPS.map((group) => [group.id, 0])) };
    const byCulture = Object.fromEntries(CULTURES.map((value) => [value, 0]));
    const byCultureAcrossTime = Object.fromEntries(CULTURES.map((value) => [value, 0]));
    const byAudience = Object.fromEntries(AUDIENCES.map((value) => [value, 0]));
    const byAudienceAcrossTime = Object.fromEntries(AUDIENCES.map((value) => [value, 0]));
    const bySportType = Object.fromEntries(SPORT_TYPES.map((value) => [value, 0]));
    const bySportTypeAcrossTime = Object.fromEntries(SPORT_TYPES.map((value) => [value, 0]));
    const byLeague = Object.fromEntries(SPORT_LEAGUES.map((value) => [value, 0]));
    const byLeagueAcrossTime = Object.fromEntries(SPORT_LEAGUES.map((value) => [value, 0]));
    const byTeam = Object.fromEntries(SPORT_TEAMS.map((value) => [value, 0]));
    const byTeamAcrossTime = Object.fromEntries(SPORT_TEAMS.map((value) => [value, 0]));
    const byBrand = { All: 0, ...Object.fromEntries(BRANDS.map((value) => [value, 0])) };
    const byBrandAcrossTime = { All: 0, ...Object.fromEntries(BRANDS.map((value) => [value, 0])) };

    const sportFilters = { ...productFilters, view: 'sport' };
    // Team choices and merchandise counts are independent of optional league/roster references.
    const hierarchyFilters = { view: 'sport', sportType: selectedSport };
    for (const product of safeProducts) {
      if (matchesProductFilters(product, productFilters, ['categoryGroup', 'category'])) {
        byCategoryGroup.All += 1;
        const group = getProductCategoryGroup(product);
        if (group && byCategoryGroup[group] !== undefined) byCategoryGroup[group] += 1;
      }
      if (matchesProductFilters(product, productFilters, ['categoryGroup', 'category', 'year', 'era'])) {
        byCategoryGroupAcrossTime.All += 1;
        const group = getProductCategoryGroup(product);
        if (group && byCategoryGroupAcrossTime[group] !== undefined) byCategoryGroupAcrossTime[group] += 1;
      }
      if (matchesProductFilters(product, productFilters, ['category'])) {
        byCat.All += 1;
        if (byCat[product.category] !== undefined) byCat[product.category] += 1;
      }
      if (matchesProductFilters(product, productFilters, ['category', 'year', 'era'])) {
        byCatAcrossTime.All += 1;
        if (byCatAcrossTime[product.category] !== undefined) byCatAcrossTime[product.category] += 1;
      }
      if (matchesProductFilters(product, productFilters, ['culture'])) {
        byCulture.All += 1;
        if (byCulture[product.culture] !== undefined) byCulture[product.culture] += 1;
      }
      if (matchesProductFilters(product, productFilters, ['culture', 'year', 'era'])) {
        byCultureAcrossTime.All += 1;
        if (byCultureAcrossTime[product.culture] !== undefined) byCultureAcrossTime[product.culture] += 1;
      }
      if (matchesProductFilters(product, productFilters, ['audience'])) {
        byAudience.All += 1;
        for (const audience of AUDIENCES.filter((value) => value !== 'All')) {
          if (matchesProductFilters(product, { ...productFilters, audience })) byAudience[audience] += 1;
        }
      }
      if (matchesProductFilters(product, productFilters, ['audience', 'year', 'era'])) {
        byAudienceAcrossTime.All += 1;
        for (const audience of AUDIENCES.filter((value) => value !== 'All')) {
          if (matchesProductFilters(product, { ...productFilters, audience }, ['year', 'era'])) byAudienceAcrossTime[audience] += 1;
        }
      }
      if (matchesProductFilters(product, productFilters, ['brand']) && product.brand) {
        byBrand.All += 1;
        if (byBrand[product.brand] !== undefined) byBrand[product.brand] += 1;
      }
      if (matchesProductFilters(product, productFilters, ['brand', 'year', 'era']) && product.brand) {
        byBrandAcrossTime.All += 1;
        if (byBrandAcrossTime[product.brand] !== undefined) byBrandAcrossTime[product.brand] += 1;
      }

      if (matchesProductFilters(product, sportFilters, ['sportType', 'league', 'team'])) {
        bySportType.All += 1;
        const sportType = getProductSportType(product);
        if (sportType && bySportType[sportType] !== undefined) bySportType[sportType] += 1;
      }
      if (matchesProductFilters(product, sportFilters, ['sportType', 'league', 'team', 'year', 'era'])) {
        bySportTypeAcrossTime.All += 1;
        const sportType = getProductSportType(product);
        if (sportType && bySportTypeAcrossTime[sportType] !== undefined) bySportTypeAcrossTime[sportType] += 1;
      }
      if (matchesProductFilters(product, sportFilters, ['league', 'team'])) {
        const leagues = getProductLeagues(product);
        if (leagues.length > 0) byLeague.All += 1;
        for (const league of leagues) {
          if (byLeague[league] !== undefined) byLeague[league] += 1;
        }
      }
      if (matchesProductFilters(product, sportFilters, ['league', 'team'])) {
        const teams = getProductTeams(product);
        if (teams.length > 0) byTeam.All += 1;
        for (const team of teams) {
          if (byTeam[team] !== undefined) byTeam[team] += 1;
        }
      }
      if (matchesProductFilters(product, hierarchyFilters, ['league', 'team', 'era', 'year'])) {
        const leagues = getProductLeagues(product);
        if (leagues.length > 0) byLeagueAcrossTime.All += 1;
        for (const league of leagues) {
          if (byLeagueAcrossTime[league] !== undefined) byLeagueAcrossTime[league] += 1;
        }
      }
      if (matchesProductFilters(product, hierarchyFilters, ['team', 'era', 'year'])) {
        const teams = getProductTeams(product);
        if (teams.length > 0) byTeamAcrossTime.All += 1;
        for (const team of teams) {
          if (byTeamAcrossTime[team] !== undefined) byTeamAcrossTime[team] += 1;
        }
      }
    }

    return {
      byCat,
      byCatAcrossTime,
      byCategoryGroup,
      byCategoryGroupAcrossTime,
      byCulture,
      byCultureAcrossTime,
      byAudience,
      byAudienceAcrossTime,
      bySportType,
      bySportTypeAcrossTime,
      byLeague,
      byLeagueAcrossTime,
      byTeam,
      byTeamAcrossTime,
      byBrand,
      byBrandAcrossTime,
    };
  }, [safeProducts, productFilters]);

  const filtered = useMemo(() => {
    const products = safeProducts.filter((product) => matchesProductFilters(product, productFilters));
    products.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.name.localeCompare(b.name));
    return products;
  }, [safeProducts, productFilters]);

  const cultureSubcategoryCounts = useMemo(() => {
    const filtersWithoutCultureSubcategory = { ...productFilters, cultureSubcategory: 'All' };
    return Object.fromEntries(CULTURE_SPACE_SUBCATEGORIES.map((subcategory) => [
      subcategory.id,
      safeProducts.filter((product) => matchesProductFilters(product, {
        ...filtersWithoutCultureSubcategory,
        cultureSubcategory: subcategory.id,
      })).length,
    ]));
  }, [safeProducts, productFilters]);

  const clothingAudienceCounts = useMemo(() => {
    const baseFilters = {
      q,
      culture,
      category: 'Clothing',
      brand: 'All',
      era: 'All',
      year: 'All',
      audience: 'All',
      view: 'all',
      min: '',
      max: '',
      sportType: 'All',
      team: 'All',
    };
    return Object.fromEntries(['Men', 'Women', 'Kids'].map((audience) => [
      audience,
      safeProducts.filter((product) => matchesProductFilters(product, { ...baseFilters, audience })).length,
    ]));
  }, [safeProducts, q, culture]);

  const availableCategoryGroups = useMemo(() => CATEGORY_GROUPS.filter((group) => (
    countFor(counts, 'byCategoryGroupAcrossTime', group.id) > 0 || categoryGroup === group.id
  )), [counts, categoryGroup]);
  const selectedGroup = CATEGORY_GROUPS.find((group) => group.id === categoryGroup);
  const availableSubcategories = useMemo(() => (selectedGroup?.categories || [])
    .filter((value) => CATEGORIES.includes(value) && (countFor(counts, 'byCatAcrossTime', value) > 0 || category === value))
    .map((value) => ({ value, total: countFor(counts, 'byCatAcrossTime', value) })), [selectedGroup, counts, category]);
  const availableYears = SHOP_YEAR_OPTIONS;
  const availableSports = useMemo(() => {
    const choices = new Set([
      ...SPORT_TYPES.filter((sport) => sport !== 'All'),
      ...SPORT_SEASON_COMPETITIONS.map((entry) => entry.sport),
    ]);
    return ['All', ...[...choices].sort((a, b) => a.localeCompare(b))];
  }, []);
  const availableLeagues = useMemo(() => {
    const catalogueLeagues = SPORT_LEAGUES.filter((league) => (
      league !== 'All'
      && (countFor(counts, 'byLeagueAcrossTime', league) > 0 || selectedLeague === league)
    ));
    const seasonLeagues = seasonCompetitions.map((entry) => entry.competition);
    const choices = [...new Set([...seasonLeagues, ...catalogueLeagues, ...(selectedLeague !== 'All' ? [selectedLeague] : [])])];
    return ['All', ...choices];
  }, [counts, seasonCompetitions, selectedLeague]);
  const hasAvailableLeagues = availableLeagues.some((league) => league !== 'All');
  const availableTeams = useMemo(() => {
    const catalogueTeams = SPORT_TEAMS.filter((team) => (
      team !== 'All'
      && (countFor(counts, 'byTeamAcrossTime', team) > 0 || selectedTeam === team)
    ));
    const seasonTeams = selectedLeague === 'All'
      ? seasonCompetitions.flatMap((entry) => entry.teams)
      : selectedSeasonCompetition?.teams || [];
    const choices = new Set([
      ...seasonTeams,
      ...catalogueTeams,
      ...(selectedTeam !== 'All' ? [selectedTeam] : []),
    ]);
    return ['All', ...[...choices].sort((a, b) => a.localeCompare(b))];
  }, [counts, seasonCompetitions, selectedLeague, selectedSeasonCompetition, selectedTeam]);
  const availableBrands = useMemo(() => BRANDS.filter((value) => (
    countFor(counts, 'byBrandAcrossTime', value) > 0 || brand === value
  )), [counts, brand]);
  const sortedCultures = useMemo(() => [
    'All',
    ...CULTURES.filter((value) => value !== 'All').sort((a, b) => {
      const countDiff = countFor(counts, 'byCultureAcrossTime', b) - countFor(counts, 'byCultureAcrossTime', a);
      return countDiff || CULTURES.indexOf(a) - CULTURES.indexOf(b);
    }),
  ], [counts]);
  const sortedAudiences = useMemo(() => [
    'All',
    ...AUDIENCES.filter((value) => value !== 'All').sort((a, b) => {
      const countDiff = countFor(counts, 'byAudienceAcrossTime', b) - countFor(counts, 'byAudienceAcrossTime', a);
      return countDiff || AUDIENCES.indexOf(a) - AUDIENCES.indexOf(b);
    }),
  ], [counts]);
  const categorySuggestions = useMemo(() => getSearchCategorySuggestions(searchInput), [searchInput]);

  const browseBrandArchive = () => {
    const next = new URLSearchParams(params);
    for (const key of ['culture', 'categoryGroup', 'category', 'brand', 'audience', 'sport', 'league', 'team', 'min', 'max', 'view']) next.delete(key);
    next.set('view', 'archive');
    setParams(next);
    scrollToResults();
  };

  const browseClothingFor = (audience) => {
    const next = new URLSearchParams(params);
    for (const key of ['view', 'brand', 'sport', 'league', 'team', 'min', 'max']) next.delete(key);
    next.set('categoryGroup', 'wearables');
    next.set('category', 'Clothing');
    next.delete('audience');
    next.set('audience', audience);
    setParams(next);
    scrollToResults();
  };

  const activeFilters = [];
  if (view !== 'all') {
    const viewLabels = { new: 'New arrivals', featured: 'Featured picks', bestsellers: 'Featured picks', archive: 'Brand & heritage archive', sport: 'Sport & teams' };
    activeFilters.push({ key: 'view', value: view, label: viewLabels[view] || 'Collection view', def: 'all' });
  }
  if (culture !== 'All') activeFilters.push({ key: 'culture', value: culture, label: `Catalogue browse tag: ${CULTURE_LABELS[culture] || culture}`, def: 'All' });
  if (selectedCultureSubcategoryInfo) activeFilters.push({ key: 'cultureSubcategory', value: selectedCultureSubcategory, label: `Culture Space subcategory: ${selectedCultureSubcategoryInfo.label}`, def: 'All' });
  if (categoryGroup !== 'All') activeFilters.push({ key: 'categoryGroup', value: categoryGroup, label: `Category: ${selectedGroup?.label || categoryGroup}`, def: 'All' });
  if (category !== 'All') activeFilters.push({ key: 'category', value: category, label: `Subcategory: ${category}`, def: 'All' });
  if (selectedSport !== 'All') activeFilters.push({ key: 'sport', value: selectedSport, label: `Sport: ${SPORT_LABELS[selectedSport] || selectedSport}`, def: 'All' });
  if (selectedLeague !== 'All') activeFilters.push({ key: 'league', value: selectedLeague, label: `League / competition: ${selectedLeague}`, def: 'All' });
  if (selectedTeam !== 'All') activeFilters.push({ key: 'team', value: selectedTeam, label: `Team: ${selectedTeam}`, def: 'All' });
  if (selectedYear !== 'All') activeFilters.push({
    key: 'year',
    value: selectedYear,
    label: selectedTimeline ? `Cultural period: ${selectedTimeline.label}` : `Year / era relevance: ${selectedYear}`,
    def: 'All',
  });
  if (selectedEra !== 'All') activeFilters.push({ key: 'era', value: selectedEra, label: `Period: ${ERA_LABELS[selectedEra] || selectedEra}`, def: 'All' });
  if (selectedAudience !== 'All') activeFilters.push({ key: 'audience', value: selectedAudience, label: `Audience: ${AUDIENCE_FILTER_LABELS[selectedAudience] || selectedAudience}`, def: 'All' });
  if (brand !== 'All') activeFilters.push({ key: 'brand', value: brand, label: `Brand: ${brand}`, def: 'All' });
  if (q) activeFilters.push({ key: 'q', value: q, label: `Search: “${q}”`, def: '' });
  if (min) activeFilters.push({ key: 'min', value: min, label: `Min: R${min}`, def: '' });
  if (max) activeFilters.push({ key: 'max', value: max, label: `Max: R${max}`, def: '' });

  const removeFilter = (filter) => {
    if (filter.key === 'year' || filter.key === 'era') {
      setTimeFacet('All');
      return;
    }
    if (filter.key === 'categoryGroup') {
      setCategoryGroup('All');
      return;
    }
    if (filter.key === 'audience') {
      setAudience('All');
      return;
    }
    if (filter.key === 'sport' || filter.key === 'league' || filter.key === 'team') {
      setSportFacet(filter.key, 'All');
      return;
    }
    setParam(filter.key, filter.def, 'All');
  };

  const typeTitle = category !== 'All'
    ? category
    : selectedCultureSubcategoryInfo?.label
      || (categoryGroup !== 'All' ? selectedGroup?.label : null);
  const timeTitle = selectedYear !== 'All'
    ? selectedTimeLabel
    : selectedEra !== 'All' ? (ERA_LABELS[selectedEra] || selectedEra) : null;
  const pageTitle = view === 'sport'
    ? `Sport & Teams${selectedSport !== 'All' ? ` · ${SPORT_LABELS[selectedSport] || selectedSport}` : ''}${culture !== 'All' ? ` · ${CULTURE_LABELS[culture] || culture}` : ''}${typeTitle ? ` · ${typeTitle}` : ''}${timeTitle ? ` · ${timeTitle}` : ''}`
    : brand !== 'All'
      ? `${brand} Archive${timeTitle ? ` · ${timeTitle}` : ''}`
      : view === 'archive'
        ? `Brand & Heritage Archive${timeTitle ? ` · ${timeTitle}` : ''}`
        : [culture !== 'All' ? (CULTURE_LABELS[culture] || culture) : null, typeTitle, timeTitle].filter(Boolean).join(' · ')
          || (view === 'new' ? 'New Arrivals' : (view === 'featured' || view === 'bestsellers') ? 'Featured Pieces' : 'Shop All');

  const categoryFilter = (
    <>
      <ul className="filter-list">
        <li>
          <button
            className={`filter-option ${categoryGroup === 'All' ? 'active' : ''}`}
            onClick={() => setCategoryGroup('All')}
            aria-pressed={categoryGroup === 'All'}
          >
            <span className="filter-radio" aria-hidden="true" />
            <span style={{ flex: 1 }}>All categories</span>
            <span className="filter-count">{facetCountLabel(counts, 'byCategoryGroup', 'All')}</span>
          </button>
        </li>
        {availableCategoryGroups.map((group) => {
          const total = countFor(counts, 'byCategoryGroupAcrossTime', group.id);
          const isEmpty = total === 0;
          const isActive = categoryGroup === group.id;
          const countLabel = facetCountLabel(counts, 'byCategoryGroup', group.id);
          return (
            <li key={group.id}>
              <button
                className={`filter-option ${isActive ? 'active' : ''} ${isEmpty ? 'is-empty' : ''}`}
                onClick={() => setCategoryGroup(group.id)}
                aria-pressed={isActive}
                disabled={isEmpty && !isActive}
                title={`${group.label} (${countLabel} matches)`}
              >
                <span className="filter-radio" aria-hidden="true" />
                <span style={{ flex: 1 }}>{group.label}</span>
                <span className="filter-count">{countLabel}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {selectedGroup && (
        <div className="shop-subcategory-block">
          <div className="shop-facet-group-heading"><span>Subcategories in {selectedGroup.label}</span><span>{facetCountLabel(counts, 'byCat', 'All')} matches</span></div>
          <ul className="filter-list">
            <li>
              <button
                className={`filter-option ${category === 'All' ? 'active' : ''}`}
                onClick={() => setParam('category', 'All', 'All')}
                aria-pressed={category === 'All'}
              >
                <span className="filter-radio" aria-hidden="true" />
                <span style={{ flex: 1 }}>All in {selectedGroup.label}</span>
                <span className="filter-count">{facetCountLabel(counts, 'byCat', 'All')}</span>
              </button>
            </li>
            {availableSubcategories.map(({ value, total }) => {
              const isEmpty = total === 0;
              const isActive = category === value;
              const countLabel = facetCountLabel(counts, 'byCat', value);
              return (
                <li key={value}>
                  <button
                    className={`filter-option ${isActive ? 'active' : ''} ${isEmpty ? 'is-empty' : ''}`}
                    onClick={() => setParam('category', value, 'All')}
                    aria-pressed={isActive}
                    disabled={isEmpty && !isActive}
                    title={`${value} (${countLabel} matches)`}
                  >
                    <span className="filter-radio" aria-hidden="true" />
                    <span style={{ flex: 1 }}>{value}</span>
                    <span className="filter-count">{countLabel}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Shop</span>
            {culture !== 'All' && <><span className="breadcrumb-sep">/</span><span>{CULTURE_LABELS[culture] || culture}</span></>}
            {view === 'sport' && <><span className="breadcrumb-sep">/</span><span>Sport &amp; Teams</span></>}
            {selectedCultureSubcategoryInfo && <><span className="breadcrumb-sep">/</span><span>{selectedCultureSubcategoryInfo.label}</span></>}
            {categoryGroup !== 'All' && <><span className="breadcrumb-sep">/</span><span>{selectedGroup?.label}</span></>}
            {category !== 'All' && <><span className="breadcrumb-sep">/</span><span>{category}</span></>}
            {selectedYear !== 'All' && <><span className="breadcrumb-sep">/</span><span>{selectedTimeLabel}</span></>}
          </div>
          <div className="page-hero-inner">
            <div>
              <p className="eyebrow">The Culture Space Shop</p>
              <h1 className="display-lg">{pageTitle}</h1>
              <p className="lead">
                {view === 'sport'
                  ? 'Browse all explicitly sport-tagged clothing, accessories, equipment and fan goods across product types.'
                  : 'Filter by catalogue browse tag, product group, sport, league, team or year.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container shop-context-container">
        <aside className="shop-cultural-context" aria-label="About product labels and sourcing">
          <div>
            <strong>Shop with context.</strong>
            <p>Culture Space brings together heritage-inspired designs, licensed sportswear and selected archive listings. Catalogue browse tags are editorial product filters—not language-learning categories, proof of community authorship, authenticity or place of manufacture. Check each product page for the sourcing and availability details we have.</p>
          </div>
          <Link to="/discover">Explore the source-linked guide <span aria-hidden="true">↗</span></Link>
        </aside>
      </div>

      <div className="container">
        <div className="shop-layout">
          <aside className={`shop-sidebar ${mobileFiltersOpen ? 'open' : ''}`} aria-label="Shop filters">
            <div className="filter-block shop-culture-filter-block">
              <div className="filter-title">Catalogue browse tag</div>
              <p className="shop-filter-help">A product filter only—not a language category or proof of maker, origin or authenticity.</p>
              <ul className="filter-list">
                {sortedCultures.map((value) => {
                  const countLabel = facetCountLabel(counts, 'byCulture', value);
                  const isActive = culture === value;
                  return (
                    <li key={value}>
                      <button className={`filter-option ${isActive ? 'active' : ''}`} onClick={() => setParam('culture', value, 'All')} aria-pressed={isActive} title={`${CULTURE_LABELS[value] || value} (${countLabel} matches)`}>
                        <span className="filter-radio" aria-hidden="true" />
                        <span style={{ flex: 1 }}>{CULTURE_LABELS[value] || value}</span>
                        <span className="filter-count">{countLabel}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {culture === 'Culture Space' && (
                <div className="shop-subcategory-block shop-culture-subcategory shop-culture-movements" aria-label="Culture Space subcategories">
                  <div className="shop-facet-group-heading"><span>Culture Space subcategories</span></div>
                  <p className="shop-filter-help shop-nested-help">Period choices describe cultural history, not product manufacture dates.</p>
                  <ul className="filter-list">
                    <li>
                      <button
                        className={`filter-option ${selectedCultureSubcategory === 'All' ? 'active' : ''}`}
                        onClick={() => setParam('cultureSubcategory', 'All', 'All')}
                        aria-pressed={selectedCultureSubcategory === 'All'}
                      >
                        <span className="filter-radio" aria-hidden="true" />
                        <span style={{ flex: 1 }}>All Culture Space styles</span>
                      </button>
                    </li>
                    {CULTURE_SPACE_SUBCATEGORIES.map((subcategory) => {
                      const isActive = selectedCultureSubcategory === subcategory.id;
                      const matchingProducts = cultureSubcategoryCounts[subcategory.id] || 0;
                      const productCount = `${matchingProducts} ${matchingProducts === 1 ? 'product' : 'products'}`;
                      return (
                        <li key={subcategory.id}>
                          <button
                            className={`filter-option ${isActive ? 'active' : ''}`}
                            onClick={() => setParam('cultureSubcategory', subcategory.id, 'All')}
                            aria-pressed={isActive}
                            title={`${subcategory.label}: ${productCount} match the current filters`}
                          >
                            <span className="filter-radio" aria-hidden="true" />
                            <span style={{ flex: 1 }}>{subcategory.label}</span>
                            <span className="filter-count">{productCount}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
              {culture !== 'All' && (
                <div className="shop-subcategory-block shop-culture-subcategory">
                  <div className="shop-facet-group-heading">
                    <span>Product groups for {CULTURE_LABELS[culture] || culture}</span>
                    <span>{facetCountLabel(counts, 'byCulture', culture)} matches</span>
                  </div>
                  <p className="shop-filter-help shop-nested-help">Choose a group, then a subcategory.</p>
                  <div className="shop-category-options">{categoryFilter}</div>
                </div>
              )}

            <div className="shop-subcategory-block shop-culture-subcategory shop-culture-sport">
              <div className="filter-title">Sport / discipline</div>
              <p className="shop-filter-help">
                Choose an individual team directly. League and season-roster references are separate; a team's products appear through explicit catalogue team links, not roster membership.
              </p>
              <select className="sort-select shop-filter-select" value={selectedSport} onChange={(event) => setSportFacet('sport', event.target.value)} aria-label="Filter by sport or discipline">
                {availableSports.map((sport) => {
                  if (sport === 'All') {
                    return <option key={sport} value={sport}>All sports ({countFor(counts, 'bySportType', 'All')} catalogue matches)</option>;
                  }
                  const seasonCount = selectedTimeIsExactYear ? getSportSeasonCompetitions(sport, selectedYear).length : 0;
                  const seasonLabel = !selectedTimeIsExactYear
                    ? 'choose exact year for rosters'
                    : seasonCount === 1 ? '1 roster reference' : `${seasonCount} roster references`;
                  return (
                    <option key={sport} value={sport}>
                      {SPORT_LABELS[sport] || sport} ({seasonLabel} · {countFor(counts, 'bySportType', sport)} catalogue matches)
                    </option>
                  );
                })}
              </select>
              {selectedSport !== 'All' && (
                <div className="shop-subcategory-block shop-sport-subcategory">
                  <div className="shop-facet-group-heading">
                    <span>Competitions for {SPORT_LABELS[selectedSport] || selectedSport}</span>
                    <span>Optional competition filter</span>
                  </div>
                  <p className="shop-filter-help shop-nested-help">
                    {!selectedTimeIsExactYear
                      ? 'Choose an exact year in the toolbar to view roster references.'
                      : seasonCompetitions.length > 0
                        ? `${seasonCompetitions.length} roster references for ${selectedYear}.`
                        : `No ${SPORT_LABELS[selectedSport] || selectedSport} roster is listed for ${selectedYear}.`}
                  </p>
                  <div className="shop-facet-field">
                    <label className="shop-facet-field-label" htmlFor="sport-league-select">Competition / league</label>
                    {hasAvailableLeagues ? (
                      <select id="sport-league-select" className="sort-select shop-filter-select" value={selectedLeague} onChange={(event) => setSportFacet('league', event.target.value)} aria-label="Filter by competition or league">
                        <option value="All">All competitions ({availableLeagues.length - 1} listed)</option>
                        {seasonCompetitions.length > 0 && (
                          <optgroup label={`Roster references available for ${selectedYear} — reference only`}>
                            {seasonCompetitions.map((entry) => (
                              <option key={entry.competition} value={entry.competition}>
                                {entry.competition} · {entry.season} · {entry.teams.length} teams
                              </option>
                            ))}
                          </optgroup>
                        )}
                        {availableLeagues.filter((league) => league !== 'All' && !seasonCompetitions.some((entry) => entry.competition === league)).length > 0 && (
                          <optgroup label="Explicit catalogue competition tags">
                            {availableLeagues.filter((league) => league !== 'All' && !seasonCompetitions.some((entry) => entry.competition === league)).map((league) => (
                              <option key={league} value={league}>{league}</option>
                            ))}
                          </optgroup>
                        )}
                      </select>
                    ) : (
                      <p className="shop-filter-help shop-facet-empty">
                        {!selectedTimeIsExactYear
                          ? 'Choose an exact year in the toolbar to view roster references.'
                          : `No competitions listed for ${selectedSport} in ${selectedYear}.`}
                      </p>
                    )}
                    {selectedSeasonCompetition && (
                      <p className="shop-facet-meta">
                        {selectedSeasonCompetition.season} snapshot · {selectedSeasonCompetition.teams.length} listed teams · {countFor(counts, 'byLeague', selectedLeague)} catalogue matches under the current filters.
                      </p>
                    )}
                  </div>
                  <div className="shop-facet-field">
                    <label className="shop-facet-field-label" htmlFor="sport-team-select">Team</label>
                    {availableTeams.some((team) => team !== 'All') || selectedTeam !== 'All' ? (
                      <>
                        <select id="sport-team-select" className="sort-select shop-filter-select" value={selectedTeam} onChange={(event) => setSportFacet('team', event.target.value)} aria-label="Filter by team">
                          {availableTeams.map((team) => (
                            <option key={team} value={team}>
                              {team === 'All'
                                ? `All teams (${countFor(counts, 'byTeam', 'All')} catalogue matches)`
                                : `${team} (${countFor(counts, 'byTeam', team)} catalogue matches)`}
                            </option>
                          ))}
                        </select>
                        {selectedSeasonCompetition && (
                          <p className="shop-facet-meta">
                            These {selectedSeasonCompetition.teams.length} names come from the {selectedSeasonCompetition.season} reference roster; roster membership does not assign products to this competition.
                          </p>
                        )}
                      </>
                    ) : (
                      <p className="shop-filter-help shop-facet-empty">No team associations are recorded for this selection.</p>
                    )}
                  </div>
                </div>
              )}
            </div>
              {view !== 'sport' && (
                <div className="shop-subcategory-block shop-culture-subcategory shop-culture-team-tags">
                  <div className="shop-facet-group-heading"><span>Catalogue team tags</span></div>
                  <p className="shop-filter-help shop-nested-help">Teams explicitly linked to catalogue products.</p>
                  <select className="sort-select shop-filter-select" value={selectedTeam} onChange={(event) => setSportFacet('team', event.target.value)} aria-label="Filter by catalogue team tag">
                    {availableTeams.map((team) => (
                      <option key={team} value={team}>
                        {team === 'All'
                          ? `All team tags (${facetCountLabel(counts, 'byTeam', 'All')} catalogue matches)`
                          : `${team} (${facetCountLabel(counts, 'byTeam', team)} catalogue matches)`}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {culture === 'All' && (
              <div className="filter-block">
                <div className="filter-title">Product group / type</div>
                <p className="shop-filter-help">Choose a group, then an optional subcategory.</p>
                <div className="shop-category-options">{categoryFilter}</div>
              </div>
            )}

            <div className="filter-block">
              <div className="filter-title">Audience <span className="shop-filter-subtitle">(choose one)</span></div>
              <p className="shop-filter-help">Choose one. Men, Women and Kids start in Clothing when no group is selected.</p>
              <ul className="filter-list">
                {sortedAudiences.map((audience) => {
                  const total = countFor(counts, 'byAudienceAcrossTime', audience);
                  const countLabel = facetCountLabel(counts, 'byAudience', audience);
                  const isActive = selectedAudience === audience;
                  const isEmpty = audience !== 'All' && total === 0;
                  return (
                    <li key={audience}>
                      <button className={`filter-option ${isActive ? 'active' : ''} ${isEmpty ? 'is-empty' : ''}`} onClick={() => setAudience(audience)} aria-pressed={isActive} disabled={isEmpty && !isActive} title={`${AUDIENCE_FILTER_LABELS[audience] || audience} (${countLabel} matches)`}>
                        <span className="filter-radio" aria-hidden="true" />
                        <span style={{ flex: 1 }}>{AUDIENCE_FILTER_LABELS[audience] || audience}</span>
                        <span className="filter-count">{countLabel}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="filter-block">
              <div className="filter-title">Brand / label</div>
              <p className="shop-filter-help">Only tagged brands appear.</p>
              <select className="sort-select shop-filter-select" value={brand} onChange={(event) => setParam('brand', event.target.value, 'All')} aria-label="Filter by brand">
                <option value="All">All brands ({facetCountLabel(counts, 'byBrand', 'All')})</option>
                {availableBrands.map((value) => (
                  <option key={value} value={value}>
                    {value} ({facetCountLabel(counts, 'byBrand', value)})
                  </option>
                ))}
              </select>
              {selectedYear !== 'All' && countFor(counts, 'byBrand', 'All') === 0 && <p className="shop-filter-help">No tagged brands match these filters.</p>}
              {(view === 'archive' || brand !== 'All') && <p className="shop-filter-help shop-archive-note">Archive listings may not have confirmed current prices or stock. Enquire before purchase.</p>}
            </div>

            {archiveListingView ? (
              <div className="filter-block">
                <div className="filter-title">Price &amp; availability</div>
                <p className="shop-filter-help">Archive prices and stock are not treated as confirmed checkout inventory.</p>
              </div>
            ) : (
              <div className="filter-block">
                <div className="filter-title">Price (ZAR)</div>
                <div className="price-inputs">
                  <input className="price-input" type="number" min="0" placeholder="Min" value={min} onChange={(event) => setParam('min', event.target.value)} aria-label="Minimum price" />
                  <span style={{ color: '#9A9288' }}>–</span>
                  <input className="price-input" type="number" min="0" placeholder="Max" value={max} onChange={(event) => setParam('max', event.target.value)} aria-label="Maximum price" />
                </div>
              </div>
            )}

            <div className="filter-block">
              <div className="filter-title">Quick browse</div>
              <ul className="filter-list">
                {[
                  { value: 'all', label: 'All products' },
                  { value: 'new', label: 'New arrivals' },
                  { value: 'featured', label: 'Featured picks' },
                  { value: 'archive', label: 'Brand & heritage archive' },
                  { value: 'men-clothing', label: 'Men’s clothing only', audience: 'Men' },
                  { value: 'women-clothing', label: 'Women’s clothing only', audience: 'Women' },
                  { value: 'kids-clothing', label: 'Kids’ clothing only', audience: 'Kids' },
                ].map((option) => {
                  const isPreset = Boolean(option.audience);
                  const count = isPreset ? clothingAudienceCounts[option.audience] || 0 : null;
                  const isActive = isPreset
                    ? category === 'Clothing' && selectedAudience === option.audience
                    : view === option.value;
                  return (
                    <li key={option.value}>
                      <button className={`filter-option ${isActive ? 'active' : ''} ${isPreset && count === 0 ? 'is-empty' : ''}`} onClick={() => isPreset ? browseClothingFor(option.audience) : option.value === 'archive' ? browseBrandArchive() : setParam('view', option.value, 'all')} aria-pressed={isActive} disabled={isPreset && count === 0 && !isActive} title={isPreset ? `${option.label} (${count})` : option.label}>
                        <span className="filter-radio" aria-hidden="true" />
                        <span style={{ flex: 1 }}>{option.label}</span>
                        {isPreset && <span className="filter-count">{count}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {activeFilters.length > 0 && <button className="filter-clear" onClick={clearAll}>Clear all filters</button>}
            <button type="button" className="btn btn-primary btn-sm filter-toggle-mobile shop-view-results" onClick={() => { setMobileFiltersOpen(false); scrollToResults(); }}>
              View {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
            </button>
          </aside>

          <div className="shop-main" ref={resultsRef}>
            <div className="shop-toolbar">
              <div className="shop-toolbar-summary">
                <button className="filter-toggle-mobile" onClick={() => setMobileFiltersOpen((open) => !open)} aria-expanded={mobileFiltersOpen}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" /></svg>
                  {mobileFiltersOpen ? 'Hide filters' : `Show filters${activeFilters.length ? ` (${activeFilters.length})` : ''}`}
                </button>
                <div>
                  <p className="shop-count" style={{ margin: 0 }}>{filtered.length} {filtered.length === 1 ? 'product' : 'products'}</p>
                </div>
              </div>
              <div className="shop-toolbar-controls" aria-label="Search and year filters">
                <div className="shop-toolbar-search">
                  <div className="shop-search-form">
                    <input
                      className="price-input"
                      type="search"
                      placeholder="Search products or categories..."
                      value={searchInput}
                      onChange={(event) => {
                        const value = event.target.value;
                        setSearchInput(value);
                        const next = new URLSearchParams(params);
                        if (value.trim()) next.set('q', value.trim());
                        else next.delete('q');
                        setParams(next, { replace: true });
                      }}
                      aria-label="Search products or categories"
                      aria-autocomplete="list"
                      aria-controls="shop-search-category-suggestions"
                      aria-expanded={Boolean(searchInput.trim() && categorySuggestions.length)}
                      autoComplete="off"
                    />
                  </div>
                  {categorySuggestions.length > 0 && (
                    <div id="shop-search-category-suggestions" className="shop-search-suggestions" aria-live="polite">
                      <div className="shop-search-suggestions-title">Matching categories</div>
                      <ul>
                        {categorySuggestions.map((suggestion) => (
                          <li key={suggestion.key}>
                            <button type="button" onClick={() => applySearchCategory(suggestion)}>
                              <span>{suggestion.label}</span>
                              <small>{suggestion.type}</small>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <div className="shop-toolbar-year">
                  <label htmlFor="shop-year-select">Year / period</label>
                  <select
                    id="shop-year-select"
                    className="sort-select shop-year-select"
                    value={selectedYear}
                    onChange={(event) => setTimeFacet('year', event.target.value)}
                    aria-label="Filter by year or cultural period"
                    aria-describedby="shop-year-filter-help"
                  >
                    <option value="All">All years</option>
                    <optgroup label="Cultural movement periods">
                      {CULTURAL_TIMELINE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Calendar year / cultural era">
                      {availableYears.map((year) => <option key={year} value={year}>{year}</option>)}
                    </optgroup>
                  </select>
                </div>
                <p id="shop-year-filter-help" className="shop-toolbar-year-help">
                  Numeric years include their culturally tagged era and timeless heritage items; this is not a product manufacture date.
                </p>
              </div>
            </div>

            {activeFilters.length > 0 && (
              <div className="active-filters">
                {activeFilters.map((filter) => (
                  <span className="filter-pill" key={`${filter.key}-${filter.value || 'single'}`}>
                    {filter.label}
                    <button type="button" aria-label={`Remove ${filter.label}`} onClick={() => removeFilter(filter)}>×</button>
                  </span>
                ))}
                <button className="filter-pill shop-clear-pill" onClick={clearAll}>Clear all</button>
              </div>
            )}

            {culture !== 'All' && (
              <div className="shop-culture-note">
                <strong>{CULTURE_LABELS[culture] || culture} · catalogue browse tag</strong>
                <span>This product filter is separate from Learn’s language starters. It does not confirm the maker, place of manufacture, community association or authenticity.</span>
                <Link to="/discover">Read source-linked context <span aria-hidden="true">↗</span></Link>
              </div>
            )}

            {selectedTimeline && (
              <div className="shop-era-note shop-timeline-note">
                <strong>{selectedTimeline.label}</strong>
                <span>{selectedTimeline.note}</span>
                <span>Results require an explicit catalogue link to this movement; the period does not date an individual product.</span>
                {selectedTimelineSubcategory?.sources
                  .filter((source) => selectedTimeline.sources.includes(source.label))
                  .map((source) => (
                    <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}</a>
                  ))}
              </div>
            )}

            {view === 'sport' && (
              <div className="shop-sport-note">
                <strong>Sport clothing &amp; goods</strong>
                <span>By default, Sport browse includes every explicitly sport-tagged product across catalog types—jerseys and other clothing, accessories, equipment and fan goods. Use product type filters to narrow the results.</span>
                <span>
                  {selectedSport === 'All'
                    ? 'Choose a sport and exact year to browse roster references.'
                    : !selectedTimeIsExactYear
                      ? `Choose an exact year in the toolbar to view ${selectedSport} rosters.`
                      : seasonCompetitions.length > 0
                        ? `${seasonCompetitions.length} ${selectedSport} roster references for ${selectedYear}.`
                        : `No ${selectedSport} roster is listed for ${selectedYear}.`}
                </span>
                {selectedSeasonCompetition?.note && <span>{selectedSeasonCompetition.note}</span>}
              </div>
            )}

            {selectedEra !== 'All' && (
              <div className="shop-era-note">
                <strong>Period focus: {ERA_LABELS[selectedEra] || selectedEra}</strong>
                <span>This is a catalogue browse grouping, not a manufacture date or claim that the item comes from this historical period.</span>
                <Link to="/discover#timeline">Read the source-linked timeline <span aria-hidden="true">↗</span></Link>
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="shop-empty">
                <h3>No products found</h3>
                <p>No products match these filters.</p>
                <div className="shop-empty-actions">
                  {selectedYear !== 'All' && <button className="btn btn-primary" onClick={() => setTimeFacet('All')}>Browse all years</button>}
                  <button className="btn btn-outline" onClick={clearAll}>Clear filters</button>
                </div>
              </div>
            ) : (
              <div className="product-grid">
                {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
