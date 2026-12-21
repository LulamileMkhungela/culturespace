import test from 'node:test';
import assert from 'node:assert/strict';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { Simulate } from 'react-dom/test-utils';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Window } from 'happy-dom';
import { createServer } from 'vite';
import { CULTURAL_TIMELINE_OPTIONS } from '../data/culture-space-subcategories.js';
import { CULTURE_LABELS, CULTURES, PRODUCTS } from '../data/products.js';

function LocationProbe() {
  const location = useLocation();
  return React.createElement('output', { 'data-testid': 'router-location' }, `${location.pathname}${location.search}`);
}

test('Shop defaults to 2026 with cultural periods, era-aware years and nested sport filters', async () => {
  const win = new Window({ url: 'http://localhost/shop' });
  const globalKeys = [
    'window',
    'document',
    'localStorage',
    'navigator',
    'HTMLElement',
    'Node',
    'requestAnimationFrame',
    'cancelAnimationFrame',
    'IS_REACT_ACT_ENVIRONMENT',
  ];
  const previousGlobals = Object.fromEntries(globalKeys.map((key) => [
    key,
    Object.getOwnPropertyDescriptor(globalThis, key),
  ]));

  globalThis.window = win;
  globalThis.document = win.document;
  globalThis.localStorage = win.localStorage;
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: win.navigator });
  globalThis.HTMLElement = win.HTMLElement;
  globalThis.Node = win.Node;
  globalThis.requestAnimationFrame = win.requestAnimationFrame.bind(win);
  globalThis.cancelAnimationFrame = win.cancelAnimationFrame.bind(win);
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;

  const vite = await createServer({
    configFile: new URL('../../vite.config.js', import.meta.url).pathname,
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const [shopModule, cartModule, wishlistModule, productCardModule] = await Promise.all([
      vite.ssrLoadModule('/src/pages/Shop.jsx'),
      vite.ssrLoadModule('/src/context/CartContext.jsx'),
      vite.ssrLoadModule('/src/context/WishlistContext.jsx'),
      vite.ssrLoadModule('/src/components/ProductCard.jsx'),
    ]);
    const Shop = shopModule.default;
    const ProductCard = productCardModule.default;
    const { CartProvider } = cartModule;
    const { WishlistProvider } = wishlistModule;

    const renderRoute = async (route) => {
      const container = document.createElement('div');
      document.body.append(container);
      const root = createRoot(container);
      await act(async () => {
        root.render(React.createElement(MemoryRouter, {
          initialEntries: [route],
          future: { v7_startTransition: true, v7_relativeSplatPath: true },
        }, React.createElement(CartProvider, null,
          React.createElement(WishlistProvider, null,
            React.createElement(React.Fragment, null,
              React.createElement(Shop),
              React.createElement(LocationProbe),
            ),
          ),
        )));
      });
      await new Promise((resolve) => setTimeout(resolve, 35));
      return {
        container,
        unmount: () => act(() => {
          root.unmount();
          container.remove();
        }),
      };
    };

    const renderProductCard = async (product) => {
      const container = document.createElement('div');
      document.body.append(container);
      const root = createRoot(container);
      await act(async () => {
        root.render(React.createElement(MemoryRouter, {
          future: { v7_startTransition: true, v7_relativeSplatPath: true },
        }, React.createElement(CartProvider, null,
          React.createElement(WishlistProvider, null, React.createElement(ProductCard, { product })),
        )));
      });
      return {
        container,
        unmount: () => act(() => {
          root.unmount();
          container.remove();
        }),
      };
    };

    const typeIntoSearch = async (input, value) => {
      await act(async () => {
        input.value = value;
        Simulate.change(input);
      });
      await new Promise((resolve) => setTimeout(resolve, 80));
    };

    const defaultShop = await renderRoute('/shop');
    const yearSelect = defaultShop.container.querySelector('.shop-toolbar-controls #shop-year-select');
    assert.ok(yearSelect, 'the year filter replaces Sort by in the toolbar');
    assert.equal(defaultShop.container.querySelector('#sort'), null);
    assert.equal(defaultShop.container.textContent.includes('Sort by'), false);
    assert.equal(yearSelect.value, '2026', 'the latest year is selected by default');
    assert.ok(defaultShop.container.querySelectorAll('.product-grid .product-card').length > 0, 'the 2026 year focus includes contemporary and timeless heritage culture items');
    assert.equal(yearSelect.getAttribute('aria-label'), 'Filter by year or cultural period');
    assert.ok(defaultShop.container.querySelector('#shop-year-filter-help')?.textContent.includes('not a product manufacture date'));
    assert.equal(yearSelect.getAttribute('aria-describedby'), 'shop-year-filter-help');
    const cultureButtons = [...defaultShop.container.querySelectorAll('.shop-culture-filter-block > ul.filter-list > li button')];
    assert.deepEqual(
      cultureButtons.map((button) => button.querySelectorAll('span')[1].textContent.trim()).sort(),
      CULTURES.map((value) => CULTURE_LABELS[value] || value).sort(),
      'every culture and language group in the catalogue is browseable from the primary filter',
    );
    assert.ok(defaultShop.container.querySelector('.shop-culture-filter-block select[aria-label="Filter by sport or discipline"]'));
    const quickBrowse = [...defaultShop.container.querySelectorAll('.filter-block')]
      .find((block) => block.querySelector('.filter-title')?.textContent.trim() === 'Quick browse');
    assert.ok(quickBrowse);
    assert.equal([...quickBrowse.querySelectorAll('button')].some((button) => button.textContent.includes('Sport & teams')), false, 'sport/discipline is nested under Culture / language, not Quick browse');
    assert.deepEqual(
      [...yearSelect.options].map((option) => option.value),
      ['All', ...CULTURAL_TIMELINE_OPTIONS.map((option) => option.value), ...Array.from({ length: 47 }, (_, index) => String(1980 + index))],
    );
    assert.equal([...yearSelect.options].some((option) => option.value === '1955' || option.value === '1976'), false);
    assert.ok([...yearSelect.options].every((option) => !option.textContent.includes('catalogue products')));
    assert.equal(defaultShop.container.textContent.includes('0 / 159'), false);
    const legacyYear = await renderRoute('/shop?year=1955');
    assert.equal(legacyYear.container.querySelector('#shop-year-select').value, '2026');
    assert.equal(legacyYear.container.querySelector('#shop-year-select option[value="1955"]'), null);
    legacyYear.unmount();
    const globalYearLabels = ['All', '1980', '1995', '2010', '2026'].map((year) => [
      year,
      yearSelect.querySelector(`option[value="${year}"]`).textContent,
    ]);
    defaultShop.unmount();

    const categoryNavigation = await renderRoute('/shop');
    const categoryOptionLabel = (button) => [...button.querySelectorAll('span')][1]?.textContent.trim();
    const findCategoryOption = (label) => [...categoryNavigation.container.querySelectorAll('.shop-category-options button.filter-option')]
      .find((button) => categoryOptionLabel(button) === label);
    const currentShopUrl = () => new URL(
      categoryNavigation.container.querySelector('[data-testid="router-location"]').textContent,
      'http://localhost',
    );
    const wearablesOption = findCategoryOption('Wearables');
    assert.ok(wearablesOption, 'category groups are available in the Shop filter');
    await act(async () => {
      wearablesOption.click();
    });
    await new Promise((resolve) => setTimeout(resolve, 50));
    assert.equal(currentShopUrl().pathname, '/shop');
    assert.equal(currentShopUrl().searchParams.get('categoryGroup'), 'wearables');
    assert.equal(categoryNavigation.container.querySelector('#shop-year-select').value, 'All', 'opening a category group shows the whole group instead of silently keeping the default year');
    assert.equal(findCategoryOption('Wearables').getAttribute('aria-pressed'), 'true');

    const clothingOption = findCategoryOption('Clothing');
    assert.ok(clothingOption, 'the selected group reveals its nested categories');
    await act(async () => {
      clothingOption.click();
    });
    await new Promise((resolve) => setTimeout(resolve, 50));
    assert.equal(currentShopUrl().searchParams.get('category'), 'Clothing');
    assert.equal(currentShopUrl().searchParams.get('categoryGroup'), 'wearables');
    assert.equal(categoryNavigation.container.querySelector('h1.display-lg').textContent.trim(), 'Clothing');
    assert.equal(findCategoryOption('Clothing').getAttribute('aria-pressed'), 'true');
    const clothingCards = [...categoryNavigation.container.querySelectorAll('.product-grid .product-card')];
    assert.equal(clothingCards.length, PRODUCTS.filter((item) => item.category === 'Clothing').length);
    assert.ok(clothingCards.every((card) => card.querySelector('.product-card-meta span:nth-child(2)')?.textContent.trim() === 'Clothing'));
    categoryNavigation.unmount();

    const categoryDeepLink = await renderRoute('/shop?category=Pottery%20%26%20Ceramics&categoryGroup=wearables');
    const deepLinkOptions = [...categoryDeepLink.container.querySelectorAll('.shop-category-options button.filter-option')];
    const deepLinkLabel = (button) => [...button.querySelectorAll('span')][1]?.textContent.trim();
    const deepLinkUrl = new URL(categoryDeepLink.container.querySelector('[data-testid="router-location"]').textContent, 'http://localhost');
    assert.equal(deepLinkUrl.searchParams.get('categoryGroup'), 'home', 'a category deep link resolves to its actual parent group');
    assert.equal(categoryDeepLink.container.querySelector('#shop-year-select').value, 'All');
    assert.equal(categoryDeepLink.container.querySelector('h1.display-lg').textContent.trim(), 'Pottery & Ceramics');
    assert.equal(deepLinkOptions.find((button) => deepLinkLabel(button) === 'Home & Living')?.getAttribute('aria-pressed'), 'true');
    assert.equal(deepLinkOptions.find((button) => deepLinkLabel(button) === 'Pottery & Ceramics')?.getAttribute('aria-pressed'), 'true');
    categoryDeepLink.unmount();

    const yearScopedCategory = await renderRoute('/shop?category=Clothing&year=2026');
    assert.equal(yearScopedCategory.container.querySelector('#shop-year-select').value, '2026', 'an explicitly chosen year still combines with the category');
    assert.ok(yearScopedCategory.container.querySelectorAll('.product-grid .product-card').length < PRODUCTS.filter((item) => item.category === 'Clothing').length);
    yearScopedCategory.unmount();

    const olderYear = await renderRoute('/shop?year=1990');
    assert.equal(olderYear.container.querySelector('#shop-year-select').value, '1990');
    assert.ok(olderYear.container.querySelectorAll('.product-grid .product-card').length > 0, 'a year with no exact catalogue year still finds the matching era and heritage culture products');
    olderYear.unmount();

    const filteredShop = await renderRoute('/shop?year=2026&culture=Zulu&brand=Culture%20Space&category=Clothing');
    const filteredYearSelect = filteredShop.container.querySelector('#shop-year-select');
    assert.equal(filteredYearSelect.value, '2026');
    assert.deepEqual(
      ['All', '1980', '1995', '2010', '2026'].map((year) => [
        year,
        filteredYearSelect.querySelector(`option[value="${year}"]`).textContent,
      ]),
      globalYearLabels,
      'year counts do not change when culture, brand, or product type filters are active',
    );
    const cultureHierarchy = filteredShop.container.querySelector('.shop-culture-subcategory');
    assert.ok(cultureHierarchy, 'culture-specific product groups and subcategories remain nested under culture');
    assert.ok(cultureHierarchy.textContent.includes('Product groups for Zulu'));
    filteredShop.unmount();

    const pantsulaPeriod = await renderRoute('/shop?year=period%3Apantsula-roots');
    assert.equal(pantsulaPeriod.container.querySelector('#shop-year-select').value, 'period:pantsula-roots');
    assert.equal(pantsulaPeriod.container.querySelectorAll('.product-grid .product-card').length, 12);
    assert.ok(pantsulaPeriod.container.querySelector('.shop-timeline-note')?.textContent.includes('1950s–60s'));
    assert.ok(pantsulaPeriod.container.querySelector('.shop-timeline-note a[href*="lifeinprogress.ch"]'));
    assert.ok(pantsulaPeriod.container.querySelector('.shop-culture-movements button[aria-pressed="true"]')?.textContent.includes('Pantsula'));
    pantsulaPeriod.unmount();

    const liveSearch = await renderRoute('/shop?year=All');
    const searchControls = liveSearch.container.querySelector('.shop-toolbar-controls');
    const searchInput = searchControls?.querySelector('input[aria-label="Search products or categories"]');
    assert.ok(searchInput, 'the search field sits with the year selector in the toolbar');
    assert.ok(searchControls.querySelector('#shop-year-select'));
    assert.equal(liveSearch.container.querySelector('.shop-sidebar .shop-search-form'), null, 'the separate Search products sidebar block is removed');
    assert.equal([...liveSearch.container.querySelectorAll('.shop-sidebar .filter-title')].some((title) => /search products/i.test(title.textContent)), false);
    await typeIntoSearch(searchInput, 'Pantsula');
    assert.ok(liveSearch.container.querySelector('.product-grid .product-card a[href="/product/pantsula-street-tee"]'));
    assert.ok(liveSearch.container.querySelector('#shop-search-category-suggestions')?.textContent.includes('Pantsula'));
    await typeIntoSearch(searchInput, 'Zikhothane');
    assert.ok(liveSearch.container.querySelector('.shop-empty'), 'an unavailable product term still returns matching category suggestions');
    const zikhothaneSuggestion = [...liveSearch.container.querySelectorAll('#shop-search-category-suggestions button')]
      .find((button) => button.textContent.includes('Izikhothane / Zikhothane') && button.textContent.includes('Culture Space subcategory'));
    assert.ok(zikhothaneSuggestion, 'alternate spellings resolve to the researched Culture Space category');
    await act(async () => {
      zikhothaneSuggestion.click();
    });
    await new Promise((resolve) => setTimeout(resolve, 80));
    assert.equal(searchInput.value, '', 'choosing a category clears the search query');
    assert.equal(liveSearch.container.querySelector('.product-grid'), null, 'no untagged products are fabricated for the category');
    assert.ok(liveSearch.container.querySelector('.shop-culture-movements button[aria-pressed="true"]')?.textContent.includes('Izikhothane'));
    liveSearch.unmount();

    const allYears = await renderRoute('/shop?year=All');
    assert.equal(allYears.container.querySelector('#shop-year-select').value, 'All');
    assert.ok(allYears.container.querySelector('.product-grid'), 'All years includes the catalogue, including undated items');
    allYears.unmount();

    const sport = await renderRoute('/shop?view=sport&sport=Football&year=2026');
    const sportHierarchy = sport.container.querySelector('.shop-sport-subcategory');
    const competition = sportHierarchy?.querySelector('select[aria-label="Filter by competition or league"]');
    const teamSelectWithoutLeague = sportHierarchy?.querySelector('#sport-team-select');
    assert.ok(sportHierarchy, 'competition and team facets appear nested under the selected sport');
    assert.equal([...competition.options].filter((option) => option.value !== 'All').length, 8);
    assert.ok(competition.querySelector('option[value="Betway Premiership"]')?.textContent.includes('16 teams'));
    assert.ok(competition.querySelector('option[value="Motsepe Foundation Championship"]'));
    assert.ok(competition.querySelector('option[value="Hollywoodbets Super League — Super Era"]'));
    assert.ok(teamSelectWithoutLeague, 'team filtering is available without first selecting a competition');
    assert.ok(teamSelectWithoutLeague.querySelector('option[value="Kaizer Chiefs"]'));
    assert.ok(teamSelectWithoutLeague.querySelector('option[value="Bafana"]'));
    const footballOption = sport.container.querySelector('select[aria-label="Filter by sport or discipline"] option[value="Football"]');
    assert.ok(footballOption?.textContent.includes('8 roster references'));
    sport.unmount();

    const selectedCompetition = await renderRoute('/shop?view=sport&sport=Football&league=Hollywoodbets%20Super%20League%20%E2%80%94%20Super%20Era&team=Richmond%20United%20Ladies&year=2026');
    const teamSelect = selectedCompetition.container.querySelector('.shop-sport-subcategory #sport-team-select');
    assert.ok(teamSelect?.querySelector('option[value="Copperbelt Ladies FC"]'));
    assert.equal(teamSelect.value, 'Richmond United Ladies');
    assert.ok(selectedCompetition.container.textContent.includes('reference roster'));
    assert.ok(selectedCompetition.container.textContent.includes('0 catalogue matches'));
    selectedCompetition.unmount();

    const teamFromLeague = await renderRoute('/shop?view=sport&sport=Football&league=Betway%20Premiership&year=2026');
    const teamChoice = teamFromLeague.container.querySelector('#sport-team-select');
    assert.ok(teamChoice?.querySelector('option[value="Kaizer Chiefs"]'));
    await act(async () => {
      teamChoice.value = 'Kaizer Chiefs';
      Simulate.change(teamChoice);
    });
    await new Promise((resolve) => setTimeout(resolve, 80));
    assert.equal(teamFromLeague.container.querySelector('#sport-league-select').value, 'All', 'choosing a team removes the optional league constraint');
    assert.ok(teamFromLeague.container.querySelector('a[href="/product/kaizer-chiefs-26-27-home-jersey"]'));
    assert.ok(teamFromLeague.container.querySelector('a[href="/product/kaizer-chiefs-26-27-away-jersey"]'));
    teamFromLeague.unmount();

    const cricket = await renderRoute('/shop?view=sport&sport=Cricket&year=2026');
    const cricketCompetitions = cricket.container.querySelector('.shop-sport-subcategory select[aria-label="Filter by competition or league"]');
    assert.ok(cricketCompetitions?.querySelector('option[value="Betway SA20"]'));
    assert.equal([...cricketCompetitions.options].filter((option) => option.value !== 'All').length, 5);
    cricket.unmount();

    const sa20 = await renderRoute('/shop?view=sport&sport=Cricket&league=Betway%20SA20&year=2026');
    const sa20Teams = sa20.container.querySelector('.shop-sport-subcategory #sport-team-select');
    assert.ok(sa20Teams?.querySelector('option[value="MI Cape Town"]'));
    assert.ok(sa20Teams.querySelector('option[value="Durban\'s Super Giants"]'));
    assert.ok(sa20Teams.querySelector('option[value="Proteas"]'), 'explicit catalogue team tags remain available independently of the selected league');
    assert.equal(sa20Teams.options.length, 8, 'six franchise teams, one catalogue-linked team and the all-teams choice');
    assert.ok(sa20.container.textContent.includes('starts 17 January 2027'));
    sa20.unmount();

    const basketball = await renderRoute('/shop?view=sport&sport=Basketball&year=2026');
    const basketballCompetitions = basketball.container.querySelector('.shop-sport-subcategory select[aria-label="Filter by competition or league"]');
    assert.ok(basketballCompetitions?.querySelector('option[value="Basketball National League — Men"]'));
    assert.ok(basketballCompetitions?.querySelector('option[value="Women’s Basketball National League"]'));
    assert.ok(basketballCompetitions.textContent.includes('10 teams'));
    basketball.unmount();

    const chiefsCard = await renderProductCard(PRODUCTS.find((item) => item.id === 'kaizer-chiefs-26-27-home-jersey'));
    const verifiedSizeCopy = chiefsCard.container.querySelector('.product-card-sizes')?.textContent;
    assert.equal(verifiedSizeCopy, 'Sizes: XS, S, M, L, XL, 3XL, 5XL');
    assert.equal(verifiedSizeCopy.includes('2XL'), false, 'the card does not imply unavailable 2XL stock');
    assert.equal(verifiedSizeCopy.includes('4XL'), false, 'the card does not imply unavailable 4XL stock');
    const visibleTags = [...chiefsCard.container.querySelectorAll('.product-card-tags .product-card-tag')]
      .map((tag) => tag.textContent.trim());
    assert.deepEqual(visibleTags, ['Kappa', 'Kaizer Chiefs', 'Season 2026/27']);
    assert.equal(visibleTags.some((tag) => ['Men', 'Football', '2010s-Now'].includes(tag)), false, 'filter metadata is not repeated as decorative card tags');
    chiefsCard.unmount();
  } finally {
    await vite.close();
    win.happyDOM.abort();
    for (const key of globalKeys) {
      const descriptor = previousGlobals[key];
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  }
});
