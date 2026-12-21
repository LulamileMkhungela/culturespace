import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES, PRODUCTS } from './products.js';
import {
  CULTURAL_TIMELINE_OPTIONS,
  CULTURE_SPACE_SUBCATEGORIES,
  getCultureSpaceSubcategory,
  getProductCultureSpaceSubcategories,
} from './culture-space-subcategories.js';
import {
  CATEGORY_GROUPS,
  DEFAULT_SHOP_YEAR,
  FIRST_SHOP_YEAR,
  LAST_SHOP_YEAR,
  SHOP_YEAR_OPTIONS,
  getShopYearCounts,
  getProductCategoryGroup,
  getProductSportType,
  getProductLeagues,
  getProductTeams,
  getProductYear,
  isSportProduct,
  matchesProductFilters,
} from './catalog-facets.js';

const product = (id) => PRODUCTS.find((item) => item.id === id);

test('catalogue avoids invented review scores and maps legacy bestseller browsing to editorial picks', () => {
  for (const item of PRODUCTS) {
    assert.equal(item.rating, undefined, `${item.id} must not publish an unverified rating`);
    assert.equal(item.reviewCount, undefined, `${item.id} must not publish an unverified review count`);
    assert.doesNotMatch(item.badge || '', /^(best seller|bestseller|popular|.*favourite)$/i, `${item.id} must not imply unverified popularity`);
  }

  assert.deepEqual(
    PRODUCTS.filter((item) => matchesProductFilters(item, { view: 'bestsellers' })).map((item) => item.id),
    PRODUCTS.filter((item) => matchesProductFilters(item, { view: 'featured' })).map((item) => item.id),
    'old bestseller links remain usable as editorial featured picks',
  );
});

test('sport browse includes explicit sport tags and sport-category items across product types', () => {
  const cricketCap = product('proteas-cricket-cap');
  assert.equal(cricketCap.category, 'Accessories');
  assert.equal(isSportProduct(cricketCap), true);
  assert.equal(getProductSportType(cricketCap), 'Cricket');

  const boxingTee = product('sa-boxing-heritage-tee');
  assert.equal(getProductSportType(boxingTee), 'Boxing');
  assert.equal(getProductSportType({ category: 'Accessories', tags: ['basketball'] }), 'Basketball');
  assert.equal(isSportProduct(product('basotho-heritage-crewneck')), false);
});

test('team facets are sourced from explicit team tags, not inferred from events', () => {
  assert.deepEqual(getProductTeams(product('bafana-2010-kids-jersey-tee')), ['Bafana']);
  assert.deepEqual(getProductTeams(product('springbok-1995-tribute-tee')), ['Springboks']);
  assert.deepEqual(getProductTeams(product('soweto-derby-supporter-scarf')), []);
});

test('sport browse includes tagged clothing and goods across their actual catalogue types', () => {
  const sportsProducts = PRODUCTS.filter((item) => matchesProductFilters(item, { view: 'sport' }));
  const categories = [...new Set(sportsProducts.map((item) => item.category))].sort();

  assert.deepEqual(categories, ['Accessories', 'Clothing', 'Cultural Goods', 'Paintings & Prints', 'Sport & Heritage']);
  assert.ok(sportsProducts.every(isSportProduct));
  assert.equal(sportsProducts.includes(product('proteas-cricket-cap')), true);
  assert.equal(sportsProducts.includes(product('little-diski-kids-tee')), true);
  assert.equal(sportsProducts.includes(product('diski-fan-sticker-pack')), true);
  assert.equal(sportsProducts.includes(product('mzansi-2010-host-nation-poster')), true);
  assert.equal(matchesProductFilters(product('basotho-heritage-crewneck'), { view: 'sport' }), false);
});

test('researched teamwear uses explicit teams, disciplines and season-start year filters', () => {
  const bafana = product('bafana-96-heritage-knit');
  const springbok26 = product('springboks-26-27-home-short-sleeve');
  const springbok25 = product('springboks-25-26-heritage-long-sleeve');
  const proteas = product('proteas-25-26-t20-match-jersey');
  const isSportMatch = (item, year) => matchesProductFilters(item, {
    view: 'sport',
    sportType: getProductSportType(item),
    team: getProductTeams(item)[0],
    year: String(year),
  });

  assert.deepEqual(getProductTeams(bafana), ['Bafana']);
  assert.equal(getProductSportType(bafana), 'Football');
  assert.equal(getProductYear(bafana), '1996');
  assert.equal(isSportMatch(bafana, 1996), true);
  assert.match(bafana.description, /not an original 1996 match jersey/i);

  assert.equal(getProductSportType(springbok26), 'Rugby');
  assert.deepEqual(getProductTeams(springbok26), ['Springboks']);
  assert.equal(springbok26.season, '2026/27');
  assert.equal(isSportMatch(springbok26, 2026), true);
  assert.equal(isSportMatch(springbok26, 2025), false);

  assert.equal(springbok25.season, '2025/26');
  assert.equal(isSportMatch(springbok25, 2025), true);
  assert.equal(isSportMatch(springbok25, 2026), false);
  assert.equal(getProductSportType(proteas), 'Cricket');
  assert.deepEqual(getProductTeams(proteas), ['Proteas']);
  assert.equal(isSportMatch(proteas, 2025), true);
});

test('new teamwear appears in sport/team/year browsing only through explicit catalogue associations', () => {
  const springbokAway = product('springboks-26-27-away-short-sleeve');
  const rivalryTee = product('springboks-rivalry-tour-tee');
  const chiefs = product('kaizer-chiefs-26-27-home-jersey');
  const bafana2026 = product('bafana-26-home-replica-jersey');
  const piratesCap = product('orlando-pirates-26-27-away-dad-cap');
  const stormersJersey = product('dhl-stormers-26-27-home-jersey');
  const selectionFor = (item, year) => ({
    view: 'sport',
    sportType: getProductSportType(item),
    team: getProductTeams(item)[0],
    year: String(year),
  });

  assert.equal(getProductSportType(springbokAway), 'Rugby');
  assert.deepEqual(getProductTeams(springbokAway), ['Springboks']);
  assert.equal(getProductYear(springbokAway), '2026');
  assert.equal(matchesProductFilters(springbokAway, selectionFor(springbokAway, 2026)), true);
  assert.equal(matchesProductFilters(springbokAway, selectionFor(springbokAway, 2025)), false);

  assert.deepEqual(getProductTeams(rivalryTee), ['Springboks']);
  assert.equal(getProductYear(rivalryTee), '2026');
  assert.equal(matchesProductFilters(rivalryTee, selectionFor(rivalryTee, 2026)), true);
  assert.equal(getProductTeams(chiefs)[0], 'Kaizer Chiefs');
  assert.equal(getProductYear(chiefs), '2026');
  assert.equal(matchesProductFilters(chiefs, selectionFor(chiefs, 2026)), true);
  assert.equal(getProductSportType(bafana2026), 'Football');
  assert.deepEqual(getProductTeams(bafana2026), ['Bafana']);
  assert.equal(getProductYear(bafana2026), '2026');
  assert.equal(matchesProductFilters(bafana2026, selectionFor(bafana2026, 2026)), true);
  assert.deepEqual(getProductTeams(piratesCap), ['Orlando Pirates']);
  assert.equal(matchesProductFilters(piratesCap, selectionFor(piratesCap, 2026)), true);
  assert.equal(getProductSportType(stormersJersey), 'Rugby');
  assert.deepEqual(getProductTeams(stormersJersey), ['DHL Stormers']);
  assert.equal(getProductYear(stormersJersey), '2026');
  assert.equal(stormersJersey.sourceOnRequest, true, 'unverified jersey sizes stay enquiry-only while remaining browsable');
  assert.equal(matchesProductFilters(stormersJersey, selectionFor(stormersJersey, 2026)), true);
});

test('league and competition choices require explicit catalogue associations', () => {
  assert.deepEqual(getProductLeagues({
    league: 'Test Premier League',
    competitions: ['National Cup', 'test premier league'],
    tags: ['PSL', 'competition:ABC League', 'league:ABC League'],
  }), ['Test Premier League', 'National Cup', 'ABC League']);
  assert.deepEqual(getProductLeagues({ name: 'PSL Champions', category: 'Sport & Heritage', tags: ['football'] }), []);
  assert.deepEqual(getProductLeagues(product('bafana-2010-kids-jersey-tee')), []);
});

test('league, team, sport and exact-year filters intersect without inferred memberships', () => {
  const linkedItem = {
    id: 'test-football-league-item',
    name: 'Test football shirt',
    category: 'Clothing',
    culture: 'Zulu',
    era: '2010s-Now',
    year: 2010,
    audience: 'Men',
    sportType: 'Football',
    league: 'Test Premier League',
    team: 'Bafana',
    tags: ['football'],
    price: 500,
  };
  const selection = { view: 'sport', sportType: 'Football', league: 'Test Premier League', team: 'Bafana', year: '2010' };
  assert.equal(matchesProductFilters(linkedItem, selection), true);
  assert.equal(matchesProductFilters(linkedItem, { ...selection, league: 'Other League' }), false);
  assert.equal(matchesProductFilters(linkedItem, { ...selection, team: 'Springboks' }), false);
  assert.equal(matchesProductFilters(linkedItem, { ...selection, year: '1995' }), false);
  assert.equal(matchesProductFilters({ ...linkedItem, league: undefined }, selection), false);
});

test('Shop offers every calendar year from 1980 through 2026 in ascending order and defaults to 2026', () => {
  assert.equal(FIRST_SHOP_YEAR, 1980);
  assert.equal(LAST_SHOP_YEAR, 2026);
  assert.equal(DEFAULT_SHOP_YEAR, '2026');
  assert.deepEqual(SHOP_YEAR_OPTIONS, Array.from(
    { length: 2026 - 1980 + 1 },
    (_, index) => String(1980 + index),
  ));
  assert.ok(!SHOP_YEAR_OPTIONS.includes('1955'));
  assert.ok(!SHOP_YEAR_OPTIONS.includes('1976'));
  assert.equal(getProductYear({ name: 'Unrecorded 1980s shirt', era: '1980s' }), null);
});

test('year counts represent global year/era relevance and stay independent of active filters', () => {
  const counts = getShopYearCounts();
  assert.equal(counts.All, PRODUCTS.length, 'All years includes tagged and undated catalogue items');
  assert.equal(counts['2026'], 224, '2026 surfaces exact associations, contemporary culture tags and timeless heritage');
  assert.equal(counts['2010'], 224);
  assert.equal(counts['1995'], 157);
  assert.equal(counts['1996'], 157);
  assert.equal(counts['1980'], 136);
  assert.equal(Object.keys(counts).some((year) => year === '1955' || year === '1976'), false);
  for (const year of SHOP_YEAR_OPTIONS) {
    assert.equal(counts[year], PRODUCTS.filter((item) => matchesProductFilters(item, { year })).length, `${year} count matches an unfiltered Shop selection`);
  }
  assert.ok(SHOP_YEAR_OPTIONS.reduce((sum, year) => sum + counts[year], 0) > PRODUCTS.length, 'year/era counts intentionally overlap because timeless heritage appears across years');
});

test('exact years use explicit product metadata, names or tags—not historical story text', () => {
  assert.equal(product('bafana-2010-kids-jersey-tee').year, 2010);
  assert.equal(getProductYear(product('bafana-2010-kids-jersey-tee')), '2010');
  assert.equal(product('bafana-96-champions-tee').year, 1996);
  assert.equal(getProductYear(product('bafana-96-champions-tee')), '1996');
  assert.equal(product('imbokodo-statement-tee').year, undefined);
  assert.equal(getProductYear(product('imbokodo-statement-tee')), null);
  assert.equal(getProductYear({ year: 1995, name: 'Two years 1995 and 1996' }), null);
});

test('Culture Space movement categories use source-backed spelling and cautious timelines', () => {
  assert.deepEqual(
    CULTURE_SPACE_SUBCATEGORIES.map(({ id }) => id),
    ['pantsula', 'kwaito', 'izikhothane', 'amabhinca'],
  );
  assert.equal(getCultureSpaceSubcategory('zikhothane')?.id, 'izikhothane');
  assert.equal(getCultureSpaceSubcategory('skhothane')?.id, 'izikhothane');
  assert.equal(getCultureSpaceSubcategory('mabhinca')?.id, 'amabhinca');
  assert.equal(getCultureSpaceSubcategory('Potshwa'), null, 'unverified terms are not promoted to categories');
  assert.ok(CULTURE_SPACE_SUBCATEGORIES.every((entry) => entry.sources.length > 0));
  assert.ok(CULTURAL_TIMELINE_OPTIONS.some((period) => period.value === 'period:pantsula-roots'));
  assert.ok(CULTURAL_TIMELINE_OPTIONS.some((period) => period.value === 'period:kwaito-postapartheid'));
  assert.ok(CULTURAL_TIMELINE_OPTIONS.some((period) => period.value === 'period:izikhothane-circa-2005'));
  assert.ok(CULTURAL_TIMELINE_OPTIONS.some((period) => period.value === 'period:amabhinca-visibility-2017'));
  assert.ok(CULTURAL_TIMELINE_OPTIONS.find((period) => period.value === 'period:amabhinca-visibility-2017').note.includes('not a movement origin'));
});

test('researched movement periods retrieve only explicitly tagged catalogue products', () => {
  const pantsulaProducts = PRODUCTS.filter((item) => getProductCultureSpaceSubcategories(item).includes('pantsula'));
  assert.equal(pantsulaProducts.length, 12);
  assert.ok(pantsulaProducts.every((item) => item.tags.some((tag) => ['pantsula', 'amapantsula'].includes(tag.toLowerCase()))));
  assert.ok(pantsulaProducts.every((item) => getProductYear(item) === null), 'movement history must not manufacture exact product years');
  assert.ok(pantsulaProducts.every((item) => matchesProductFilters(item, {
    culture: 'Culture Space',
    cultureSubcategory: 'pantsula',
    year: 'period:pantsula-roots',
  })));
  assert.equal(matchesProductFilters(product('basotho-heritage-crewneck'), {
    culture: 'Culture Space',
    year: 'period:pantsula-roots',
  }), false);

  const kwaitoProducts = PRODUCTS.filter((item) => matchesProductFilters(item, {
    culture: 'Culture Space',
    cultureSubcategory: 'kwaito',
    year: 'period:kwaito-postapartheid',
  }));
  assert.ok(kwaitoProducts.length > 0);
  assert.ok(kwaitoProducts.every((item) => item.tags.some((tag) => tag.toLowerCase() === 'kwaito')));

  const izikhothaneMatches = PRODUCTS.filter((item) => matchesProductFilters(item, {
    culture: 'Culture Space',
    cultureSubcategory: 'izikhothane',
    year: 'period:izikhothane-circa-2005',
  }));
  assert.deepEqual(izikhothaneMatches, [], 'the historical category remains searchable without inventing products');
  assert.equal(PRODUCTS.some((item) => matchesProductFilters(item, {
    culture: 'Culture Space',
    cultureSubcategory: 'amabhinca',
    year: 'period:amabhinca-visibility-2017',
  })), false, 'the mislabeled Xhosa garment is not counted as Amabhinca');
});

test('product and category text search includes explicit culture-style labels', () => {
  const pantsula = product('pantsula-street-tee');
  assert.equal(matchesProductFilters(pantsula, { q: 'Pantsula' }), true);
  assert.equal(matchesProductFilters(pantsula, { q: 'Amapantsula' }), true);
  assert.equal(matchesProductFilters(pantsula, { q: 'Pantsula', culture: 'Culture Space' }), true);
  const xhosaDress = product('amabhinca-xhosa-heritage-dress');
  assert.equal(xhosaDress.name.includes('Amabhinca'), false);
  assert.equal(matchesProductFilters(xhosaDress, { q: 'Amabhinca' }), false);
  assert.equal(matchesProductFilters(xhosaDress, { q: 'Mabhinca' }), false);
});

test('sport, team, culture, category, audience, period and exact year filters intersect', () => {
  const bafanaKids = product('bafana-2010-kids-jersey-tee');
  const exactSelection = {
    view: 'sport',
    sportType: 'Football',
    team: 'Bafana',
    culture: 'Culture Space',
    category: 'Sport & Heritage',
    audience: 'Kids',
    era: '2010s-Now',
    year: '2010',
  };
  assert.equal(matchesProductFilters(bafanaKids, exactSelection), true);
  assert.equal(matchesProductFilters(bafanaKids, { ...exactSelection, culture: 'Zulu' }), false);
  assert.equal(matchesProductFilters(bafanaKids, { ...exactSelection, team: 'Springboks' }), false);
  assert.equal(matchesProductFilters(bafanaKids, { ...exactSelection, audience: 'Women' }), false);
  assert.equal(matchesProductFilters(bafanaKids, { ...exactSelection, year: '1995' }), false);
});

test('sport, team, brand, exact year and product type can be intersected without inference', () => {
  const taggedItem = {
    id: 'test-football-item',
    name: 'Test football shirt',
    category: 'Clothing',
    culture: 'Zulu',
    era: '2010s-Now',
    year: '2010',
    audience: 'Men',
    brand: 'Test Label',
    sportType: 'Football',
    team: 'Bafana',
    tags: ['football', 'bafana'],
    price: 500,
  };
  const selection = { view: 'sport', sportType: 'Football', team: 'Bafana', category: 'Clothing', culture: 'Zulu', year: '2010', brand: 'Test Label', audience: 'Men' };
  assert.equal(matchesProductFilters(taggedItem, selection), true);
  assert.equal(matchesProductFilters(taggedItem, { ...selection, brand: 'Other Label' }), false);
  assert.equal(matchesProductFilters(taggedItem, { ...selection, year: '1995' }), false);
  assert.equal(matchesProductFilters(taggedItem, { ...selection, team: 'Springboks' }), false);
});

test('calendar-year browsing uses cultural eras while sport keeps exact product-year links', () => {
  const products2010 = PRODUCTS.filter((item) => matchesProductFilters(item, { year: '2010' }));
  assert.ok(products2010.length > 16, 'era and heritage associations supplement the 16 exact-year catalogue matches');
  assert.ok(new Set(products2010.map((item) => item.category)).size > 1, 'year relevance spans multiple product categories');
  assert.ok(products2010.every((item) => (
    getProductYear(item) === '2010'
    || (item.culture && item.era === '2010s-Now')
    || (item.culture && item.era === 'Traditional / Heritage')
  )), 'undated products enter calendar-year results only through their cultural era or timeless heritage label');

  const pantsula = product('pantsula-street-tee');
  assert.equal(matchesProductFilters(pantsula, { year: '1989' }), true);
  assert.equal(matchesProductFilters(pantsula, { year: '1990' }), false, 'an 1980s item does not leak into the 1990s');
  const modernCultureItem = product('maboneng-place-of-light-tee');
  assert.equal(matchesProductFilters(modernCultureItem, { year: '2026' }), true);
  assert.equal(matchesProductFilters(modernCultureItem, { year: '2009' }), false);
  const timelessHeritage = product('basotho-heritage-crewneck');
  assert.equal(matchesProductFilters(timelessHeritage, { year: '1980' }), true);
  assert.equal(matchesProductFilters(timelessHeritage, { year: '2026' }), true);
  assert.equal(matchesProductFilters({ era: '2010s-Now' }, { year: '2026' }), false, 'era-only products without a culture/language link are not broadened');
  assert.equal(matchesProductFilters({ culture: 'All', era: '2010s-Now' }, { year: '2026' }), false);
  assert.ok(SHOP_YEAR_OPTIONS.every((year) => PRODUCTS.some((item) => matchesProductFilters(item, { year }))));

  const period1990s = PRODUCTS.filter((item) => matchesProductFilters(item, { era: '1990s' }));
  assert.ok(period1990s.length > 0);
  assert.ok(new Set(period1990s.map((item) => item.category)).size > 1, 'broad periods must remain usable across categories');
  assert.deepEqual([...new Set(period1990s.map(getProductYear).filter(Boolean))].sort(), ['1995', '1996'], 'exact item years remain distinct from the decade label');

  const sportProducts2010 = products2010.filter((item) => matchesProductFilters(item, { view: 'sport', year: '2010' }));
  assert.ok(sportProducts2010.every((item) => getProductYear(item) === '2010'));
  assert.deepEqual([...new Set(sportProducts2010.flatMap(getProductTeams))], ['Bafana']);
});

test('the five simplified category groups filter their child types without losing them', () => {
  const grouped = CATEGORY_GROUPS.flatMap((group) => group.categories);
  const categories = CATEGORIES.filter((category) => category !== 'All');
  assert.deepEqual([...grouped].sort(), [...categories].sort());
  assert.equal(new Set(grouped).size, grouped.length);

  const clothing = product('basotho-heritage-crewneck');
  const sportTee = product('bafana-2010-kids-jersey-tee');
  assert.equal(CATEGORY_GROUPS.length, 5);
  assert.equal(getProductCategoryGroup(clothing), 'wearables');
  assert.equal(matchesProductFilters(clothing, { categoryGroup: 'wearables' }), true);
  assert.equal(matchesProductFilters(clothing, { categoryGroup: 'art' }), false);
  assert.equal(getProductCategoryGroup(sportTee), 'sport-culture');
});

test('culture and product type never leak across their selected values', () => {
  const khoisanKaross = product('traditional-leather-kaross');
  const otherCultureHomeware = PRODUCTS.find((item) => item.category === 'Home & Living' && item.culture !== 'Khoisan');
  assert.equal(matchesProductFilters(khoisanKaross, { culture: 'Khoisan', category: 'Home & Living' }), true);
  assert.equal(matchesProductFilters(otherCultureHomeware, { culture: 'Khoisan', category: 'Home & Living' }), false);
});
