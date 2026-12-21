import test from 'node:test';
import assert from 'node:assert/strict';
import { CULTURES, PRODUCTS, getAudienceCategory, matchesAudience } from './products.js';

test('catalogue uses community and culture labels without a generic tribal tag', () => {
  assert.ok(PRODUCTS.length > 0);
  for (const product of PRODUCTS) {
    assert.ok(!(product.tags || []).some((tag) => /^(tribe|tribal)$/i.test(tag)), `${product.id} should not use a generic tribal tag`);
  }
});

test('Men, Women and Unisex audience filters match only their explicit catalog labels', () => {
  assert.equal(matchesAudience('Men', ['Men']), true);
  assert.equal(matchesAudience('Unisex', ['Men']), false);
  assert.equal(matchesAudience('Women', ['Men']), false);
  assert.equal(matchesAudience('Women', ['Women']), true);
  assert.equal(matchesAudience('Unisex', ['Women']), false);
  assert.equal(matchesAudience('Men', ['Women']), false);
  assert.equal(matchesAudience('Unisex', ['Unisex']), true);
  assert.equal(matchesAudience('Men', ['Unisex']), false);
});

test('kids audience matches age-specific labels only', () => {
  assert.equal(matchesAudience('Kids', ['Kids']), true);
  assert.equal(matchesAudience('Kids (Boys)', ['Kids']), true);
  assert.equal(matchesAudience('Kids (Girls)', ['Kids']), true);
  assert.equal(matchesAudience('Unisex', ['Kids']), false);
  assert.equal(matchesAudience('Men', ['Kids']), false);
});

test('an apparel audience defaults to Clothing unless the shopper chose another type', () => {
  for (const audience of ['Men', 'Women', 'Kids']) {
    assert.equal(getAudienceCategory('All', [audience]), 'Clothing');
  }
  assert.equal(getAudienceCategory('All', ['Unisex']), 'All');
  assert.equal(getAudienceCategory('Footwear', ['Men']), 'Footwear');
  assert.equal(getAudienceCategory('Clothing', []), 'Clothing');
});

test('Basotho Men results include only explicitly tagged men’s clothing', () => {
  const category = getAudienceCategory('All', ['Men']);
  const results = PRODUCTS.filter((product) =>
    product.culture === 'Basotho' &&
    product.category === category &&
    matchesAudience(product.audience, ['Men'])
  );

  assert.deepEqual(results.map((product) => product.id), ['sotho-heritage-shirt-men']);
  assert.ok(results.every((product) => product.category === 'Clothing'));
});

test('Men, Women and Kids clothing filters remain category-safe for every culture', () => {
  for (const culture of CULTURES.filter((value) => value !== 'All')) {
    for (const audience of ['Men', 'Women', 'Kids']) {
      const category = getAudienceCategory('All', [audience]);
      const results = PRODUCTS.filter((product) =>
        product.culture === culture &&
        product.category === category &&
        matchesAudience(product.audience, [audience])
      );
      assert.ok(results.every((product) => product.category === 'Clothing'), `${culture} ${audience} result escaped Clothing`);
    }
  }
});

test('researched official and licensed teamwear lists only retailer-verified available sizes', () => {
  const initialStockIds = [
    'bafana-96-heritage-knit',
    'springboks-26-27-home-short-sleeve',
    'springboks-26-27-heritage-long-sleeve',
    'springboks-25-26-heritage-long-sleeve',
    'proteas-25-26-t20-match-jersey',
  ];
  const stockChecked = initialStockIds.map((id) => PRODUCTS.find((product) => product.id === id));

  assert.ok(stockChecked.every(Boolean));
  assert.ok(stockChecked.every((product) => product.inStock && !product.sourceOnRequest));
  assert.ok(stockChecked.every((product) => product.stockVerifiedAt === '2026-12-15'));
  assert.ok(stockChecked.every((product) => product.stockSourceName && /^https:\/\//.test(product.stockSourceUrl)));
  assert.deepEqual(stockChecked.map((product) => product.sizes), [
    ['M'],
    ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    ['3XL'],
    ['M', 'L', 'XL', '2XL', '3XL'],
  ]);
  assert.deepEqual(stockChecked.map((product) => product.price), [1999, 1599.95, 1799.95, 1799.9, 1100]);
  assert.match(PRODUCTS.find((product) => product.id === 'bafana-96-heritage-knit').description, /not an original 1996 match jersey/i);
});

test('new 2026 teamwear exposes only sizes confirmed available by retailer variant data', () => {
  const stockCheckedIds = [
    'springboks-26-27-away-short-sleeve',
    'springboks-26-27-away-long-sleeve',
    'springboks-26-27-match-home-jersey',
    'springboks-rivalry-pullover-hoodie',
    'springboks-rivalry-tour-tee',
    'springboks-reversible-bucket-hat',
    'kaizer-chiefs-26-27-home-jersey',
    'kaizer-chiefs-26-27-away-jersey',
    'bafana-26-home-replica-jersey',
    'bafana-26-home-authentic-jersey',
    'bafana-26-away-authentic-jersey',
  ];
  const stockChecked = stockCheckedIds.map((id) => PRODUCTS.find((product) => product.id === id));

  assert.ok(stockChecked.every(Boolean));
  assert.ok(stockChecked.every((product) => product.inStock && !product.sourceOnRequest));
  assert.ok(stockChecked.every((product) => product.stockVerifiedAt === '2026-12-15'));
  assert.ok(stockChecked.every((product) => product.stockSourceName && /^https:\/\//.test(product.stockSourceUrl)));
  assert.deepEqual(stockChecked.map((product) => product.sizes), [
    ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    ['S', 'M', 'L', 'XL'],
    ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    ['One Size'],
    ['XS', 'S', 'M', 'L', 'XL', '3XL', '5XL'],
    ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    ['S'],
    ['S'],
    ['S'],
  ]);
  assert.deepEqual(stockChecked.map((product) => product.price), [
    1599.95,
    1799.95,
    2499.95,
    1399.95,
    549.95,
    449,
    1299.95,
    1299.95,
    1599.9,
    2499.9,
    2499.9,
  ]);

  const matchHome = PRODUCTS.find((product) => product.id === 'springboks-26-27-match-home-jersey');
  assert.equal(matchHome.season, '2026/27');
  assert.match(matchHome.name, /26\/27 Match Replica/);
  assert.match(matchHome.story, /URL handle retains “25-26”/);
  assert.match(matchHome.story, /current feed title and Replica type/);
});

test('licensed teamwear without variant-level stock stays enquiry-only', () => {
  const enquiryOnlyIds = [
    'bafana-safa-tiro-cap',
    'orlando-pirates-26-27-away-dad-cap',
    'orlando-pirates-26-27-home-bucket-hat',
    'dhl-stormers-26-27-home-jersey',
  ];
  const enquiryOnly = enquiryOnlyIds.map((id) => PRODUCTS.find((product) => product.id === id));

  assert.ok(enquiryOnly.every(Boolean));
  assert.ok(enquiryOnly.every((product) => product.sourceOnRequest && !product.inStock));
  assert.ok(enquiryOnly.every((product) => Array.isArray(product.sizes) && product.sizes.length === 0));
  assert.ok(enquiryOnly.every((product) => !product.stockVerifiedAt));
  assert.ok(enquiryOnly.every((product) => product.sourceOnRequestTitle && product.sourceOnRequestNote));
  assert.ok(enquiryOnly.every((product) => product.stockSourceName && /^https:\/\//.test(product.stockSourceUrl)));

  const stormers = enquiryOnly.find((product) => product.id === 'dhl-stormers-26-27-home-jersey');
  assert.equal(stormers.price, 999.99);
  assert.deepEqual(stormers.teams, ['DHL Stormers']);
  assert.equal(stormers.season, '2026/27');
});
