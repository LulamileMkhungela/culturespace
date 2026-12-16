import { PRODUCTS, matchesAudience } from './products.js';
import {
  cultureTimelineMatchesProduct,
  getCultureSpaceSubcategory,
  getProductCultureSpaceSubcategories,
} from './culture-space-subcategories.js';

export const CATEGORY_GROUPS = [
  { id: 'wearables', label: 'Wearables', categories: ['Clothing', 'Knits & Knitwear', 'Footwear'] },
  { id: 'accessories', label: 'Accessories', categories: ['Accessories', 'Beadwork', 'Cultural Goods'] },
  { id: 'home', label: 'Home & Living', categories: ['Home & Living', 'Pottery & Ceramics'] },
  { id: 'art', label: 'Art & Prints', categories: ['Art & Decor', 'Paintings & Prints'] },
  { id: 'sport-culture', label: 'Sport & Culture', categories: ['Sport & Heritage', 'Music & Culture'] },
];

export function getCategoryGroupForCategory(category) {
  return CATEGORY_GROUPS.find((group) => group.categories.includes(category))?.id || null;
}

export function getProductCategoryGroup(product) {
  return getCategoryGroupForCategory(product?.category);
}

const SPORT_TAGS = {
  football: 'Football',
  soccer: 'Football',
  rugby: 'Rugby',
  cricket: 'Cricket',
  netball: 'Netball',
  basketball: 'Basketball',
  boxing: 'Boxing',
};

const TEAM_TAGS = {
  bafana: 'Bafana',
  banyana: 'Banyana',
  springbok: 'Springboks',
  proteas: 'Proteas',
};

function normalizedTags(product) {
  return new Set((product?.tags || []).map((tag) => String(tag).trim().toLowerCase()).filter(Boolean));
}

/** A team is included only when the catalog explicitly tags it. */
export function getProductTeams(product) {
  if (Array.isArray(product?.teams)) return [...new Set(product.teams.map(String).filter(Boolean))];
  if (product?.team) return [String(product.team)];
  const tags = normalizedTags(product);
  return [...new Set(Object.entries(TEAM_TAGS).filter(([tag]) => tags.has(tag)).map(([, label]) => label))];
}

/** Return only an explicit league field or a namespaced league/competition tag. */
export function getProductLeagues(product) {
  const values = [];
  for (const field of [product?.leagues, product?.league, product?.competitions, product?.competition]) {
    if (Array.isArray(field)) values.push(...field);
    else if (field) values.push(field);
  }
  for (const tag of product?.tags || []) {
    const match = String(tag).trim().match(/^(?:league|competition)\s*:\s*(.+)$/i);
    if (match?.[1]) values.push(match[1]);
  }
  const unique = new Map();
  for (const value of values) {
    const label = String(value).trim().replace(/\s+/g, ' ');
    if (label && !unique.has(label.toLowerCase())) unique.set(label.toLowerCase(), label);
  }
  return [...unique.values()];
}

/** Normalize only explicit sport tags; Sport & Heritage remains a safe fallback. */
export function getProductSportType(product) {
  if (product?.sportType) return String(product.sportType);
  const tags = normalizedTags(product);
  for (const [tag, label] of Object.entries(SPORT_TAGS)) {
    if (tags.has(tag)) return label;
  }
  return product?.category === 'Sport & Heritage' ? 'Unspecified discipline' : null;
}

export function isSportProduct(product) {
  return Boolean(getProductSportType(product));
}

/** Return a year only when structured metadata and any exact name/tag years agree unambiguously. */
export function getProductYear(product) {
  const years = new Set();
  const explicitYear = product?.year;
  if (/^(19|20)\d{2}$/.test(String(explicitYear ?? ''))) years.add(String(explicitYear));

  const sources = [product?.name, ...(product?.tags || [])].filter(Boolean);
  for (const source of sources) {
    for (const match of String(source).matchAll(/\b(?:19|20)\d{2}\b/g)) years.add(match[0]);
  }
  return years.size === 1 ? [...years][0] : null;
}

export const SPORT_TYPES = [
  'All',
  ...new Set(PRODUCTS.map(getProductSportType).filter(Boolean)),
].sort((a, b) => a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b));

export const SPORT_TEAMS = [
  'All',
  ...new Set(PRODUCTS.flatMap(getProductTeams)),
].sort((a, b) => a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b));

export const SPORT_LEAGUES = [
  'All',
  ...new Set(PRODUCTS.flatMap(getProductLeagues)),
].sort((a, b) => a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b));

export const EXACT_PRODUCT_YEARS = [
  'All',
  ...new Set(PRODUCTS.map(getProductYear).filter(Boolean)),
].sort((a, b) => a === 'All' ? -1 : b === 'All' ? 1 : Number(b) - Number(a));

export const FIRST_SHOP_YEAR = 1980;
export const LAST_SHOP_YEAR = 2026;
export const DEFAULT_SHOP_YEAR = '2026';
export const SHOP_YEAR_OPTIONS = Array.from(
  { length: LAST_SHOP_YEAR - FIRST_SHOP_YEAR + 1 },
  (_, index) => String(FIRST_SHOP_YEAR + index),
);

function culturalEraForYear(year) {
  const numericYear = Number(year);
  if (!Number.isInteger(numericYear) || numericYear < FIRST_SHOP_YEAR || numericYear > LAST_SHOP_YEAR) return null;
  if (numericYear < 1990) return '1980s';
  if (numericYear < 2000) return '1990s';
  if (numericYear < 2010) return '2000s';
  return '2010s-Now';
}

/**
 * Calendar-year browsing keeps exact catalogue links and also includes a
 * culturally tagged product when its explicit era covers that year. Timeless
 * heritage items remain relevant across years; this is not a manufacture date.
 */
export function matchesProductYearOrCulturalEra(product, year) {
  const requestedYear = String(year ?? '');
  if (getProductYear(product) === requestedYear) return true;

  const culture = String(product?.culture ?? '').trim();
  if (!culture || culture === 'All') return false;
  if (product.era === 'Traditional / Heritage') return SHOP_YEAR_OPTIONS.includes(requestedYear);
  const era = culturalEraForYear(requestedYear);
  return Boolean(era && product.era === era);
}

/** Global year/era relevance counts, independent of active Shop filters. */
export function getShopYearCounts() {
  const products = PRODUCTS.filter(Boolean);
  const counts = { All: products.length };

  for (const year of SHOP_YEAR_OPTIONS) {
    counts[year] = products.reduce(
      (total, product) => total + Number(matchesProductYearOrCulturalEra(product, year)),
      0,
    );
  }

  return counts;
}

const isSelected = (value) => {
  if (Array.isArray(value)) return value.some((item) => isSelected(item));
  return value !== undefined && value !== null && value !== '' && value !== 'All';
};

/** One shared intersection predicate powers both Shop results and facet counts. */
export function matchesProductFilters(product, filters = {}, skipFacets = []) {
  if (!product) return false;
  const skipped = new Set(Array.isArray(skipFacets) ? skipFacets : [skipFacets]);
  const shouldMatch = (facet) => !skipped.has(facet);

  if (shouldMatch('search') && filters.q?.trim()) {
    const term = filters.q.trim().toLowerCase();
    const cultureStyles = getProductCultureSpaceSubcategories(product)
      .map((id) => getCultureSpaceSubcategory(id))
      .filter(Boolean)
      .flatMap((subcategory) => [subcategory.label, ...subcategory.aliases]);
    const searchable = [
      product.name,
      product.description,
      product.story,
      product.materials,
      product.category,
      CATEGORY_GROUPS.find((group) => group.id === getProductCategoryGroup(product))?.label,
      product.culture,
      product.era,
      product.audience,
      product.brand,
      getProductYear(product),
      getProductSportType(product),
      ...getProductLeagues(product),
      ...getProductTeams(product),
      ...cultureStyles,
      ...(product.tags || []),
    ].filter(Boolean).join(' ').toLowerCase();
    if (!searchable.includes(term)) return false;
  }
  if (shouldMatch('culture') && isSelected(filters.culture)) {
    const selectedCulture = filters.culture;
    const cultureMatches = product.culture === selectedCulture
      || (selectedCulture === 'Culture Space' && getProductCultureSpaceSubcategories(product).length > 0);
    if (!cultureMatches) return false;
  }
  if (shouldMatch('cultureSubcategory') && isSelected(filters.cultureSubcategory)) {
    const selectedSubcategories = Array.isArray(filters.cultureSubcategory)
      ? filters.cultureSubcategory
      : [filters.cultureSubcategory];
    const productSubcategories = getProductCultureSpaceSubcategories(product);
    if (!selectedSubcategories.some((subcategory) => productSubcategories.includes(subcategory))) return false;
  }
  if (shouldMatch('categoryGroup') && isSelected(filters.categoryGroup) && getProductCategoryGroup(product) !== filters.categoryGroup) return false;
  if (shouldMatch('category') && isSelected(filters.category) && product.category !== filters.category) return false;
  if (shouldMatch('era') && isSelected(filters.era)) {
    const eras = Array.isArray(filters.era) ? filters.era : [filters.era];
    if (!eras.includes(product.era)) return false;
  }
  if (shouldMatch('year') && isSelected(filters.year)) {
    const selectedYears = Array.isArray(filters.year) ? filters.year : [filters.year];
    const strictSportYear = filters.view === 'sport'
      || isSelected(filters.sportType)
      || isSelected(filters.league)
      || isSelected(filters.team);
    const matchesSelectedTime = selectedYears.some((year) => (
      strictSportYear
        ? getProductYear(product) === String(year)
        : cultureTimelineMatchesProduct(String(year), product)
          || matchesProductYearOrCulturalEra(product, year)
    ));
    if (!matchesSelectedTime) return false;
  }

  const audience = filters.audience;
  if (shouldMatch('audience') && isSelected(audience)) {
    const selected = Array.isArray(audience) ? audience : [audience];
    if (!matchesAudience(product.audience, selected)) return false;
  }
  if (shouldMatch('brand') && isSelected(filters.brand) && product.brand !== filters.brand) return false;

  const sportType = filters.sportType || 'All';
  const team = filters.team || 'All';
  const league = filters.league || 'All';
  const sportIsRequired = filters.view === 'sport'
    || (shouldMatch('sportType') && isSelected(sportType))
    || (shouldMatch('team') && isSelected(team))
    || (shouldMatch('league') && isSelected(league));
  if (sportIsRequired && !isSportProduct(product)) return false;
  if (shouldMatch('sportType') && isSelected(sportType) && getProductSportType(product) !== sportType) return false;
  if (shouldMatch('league') && isSelected(league) && !getProductLeagues(product).includes(league)) return false;
  if (shouldMatch('team') && isSelected(team) && !getProductTeams(product).includes(team)) return false;

  if (shouldMatch('view')) {
    if (filters.view === 'new' && !(product.badge === 'New' || product.badge === 'Just Dropped')) return false;
    if (filters.view === 'archive' && !product.sourceOnRequest) return false;
    if (filters.view === 'featured' && !(product.featured || product.badge === 'Best Seller')) return false;
    if (filters.view === 'bestsellers' && !((product.badge && /best/i.test(product.badge)) || product.rating >= 4.8)) return false;
    if (filters.view === 'sport' && !isSportProduct(product)) return false;
  }

  if (shouldMatch('price')) {
    const min = Number.parseFloat(filters.min);
    const max = Number.parseFloat(filters.max);
    if (!Number.isNaN(min) && filters.min !== '' && product.price < min) return false;
    if (!Number.isNaN(max) && filters.max !== '' && product.price > max) return false;
  }
  return true;
}
