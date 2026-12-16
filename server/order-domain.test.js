import test from 'node:test';
import assert from 'node:assert/strict';
import { validateAndQuoteOrder } from './order-domain.js';

function payload(overrides = {}) {
  return {
    customer: {
      firstName: 'Aroha',
      lastName: 'Mokoena',
      email: 'aroha@example.co.za',
      phone: '+27 82 123 4567',
    },
    delivery: {
      address1: '12 Vilakazi Street',
      address2: '',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '1804',
      notes: '',
    },
    items: [{
      productId: 'ubuntu-graphic-tee',
      name: 'Client supplied name',
      price: 1,
      qty: 2,
      size: 'M',
      color: 'Sand',
      image: 'https://example.invalid/fake.jpg',
    }],
    totals: { subtotal: 900, delivery: 85, total: 985, currency: 'ZAR' },
    ...overrides,
  };
}

test('quotes an order using server-owned product information', () => {
  const result = validateAndQuoteOrder(payload());
  assert.equal(result.ok, true);
  assert.deepEqual(result.totals, { subtotal: 900, delivery: 85, total: 985, currency: 'ZAR' });
  assert.equal(result.items[0].name, 'Ubuntu Graphic Tee');
  assert.equal(result.items[0].price, 450);
  assert.equal(result.items[0].image, '/images/product-ubuntu-tee.jpg');
  assert.equal(result.customer.firstName, 'Aroha');
  assert.equal(result.delivery.country, 'South Africa');
});

test('rejects a modified price or client total', () => {
  const changedPrice = payload({ totals: { subtotal: 2, delivery: 85, total: 87 } });
  const result = validateAndQuoteOrder(changedPrice);
  assert.equal(result.ok, false);
  assert.equal(result.status, 409);
  assert.match(result.error, /total has changed/i);
  assert.equal(result.totals.total, 985);
});

test('rejects enquiry-only listings from the online checkout', () => {
  const result = validateAndQuoteOrder(payload({
    items: [{ productId: 'loxion-kulca-heritage-tee', qty: 1, size: 'M', color: 'Black' }],
    totals: { subtotal: 650, delivery: 85, total: 735 },
  }));
  assert.equal(result.ok, false);
  assert.equal(result.status, 409);
  assert.match(result.error, /availability enquiry/i);
});

test('rejects unsupported variants and invalid South African postcodes', () => {
  const invalidSize = validateAndQuoteOrder(payload({
    items: [{ productId: 'ubuntu-graphic-tee', qty: 1, size: 'XXXL', color: 'Sand' }],
    totals: { subtotal: 450, delivery: 85, total: 535 },
  }));
  assert.equal(invalidSize.ok, false);
  assert.match(invalidSize.error, /valid size/i);

  const invalidPostcode = validateAndQuoteOrder(payload({
    delivery: { ...payload().delivery, postalCode: '18A4' },
  }));
  assert.equal(invalidPostcode.ok, false);
  assert.match(invalidPostcode.error, /four-digit/i);
});

test('applies free nationwide delivery at the published threshold', () => {
  const result = validateAndQuoteOrder(payload({
    items: [{ productId: 'ndebele-geometry-hoodie', qty: 1, size: 'M', color: 'Charcoal' }],
    totals: { subtotal: 1200, delivery: 0, total: 1200 },
  }));
  assert.equal(result.ok, true);
  assert.equal(result.totals.delivery, 0);
});

test('quotes cents-priced teamwear using integer minor-unit arithmetic', () => {
  const result = validateAndQuoteOrder(payload({
    items: [{ productId: 'springboks-26-27-home-short-sleeve', qty: 2, size: '3XL', color: 'Gorge Green/Gold' }],
    totals: { subtotal: 3199.9, delivery: 0, total: 3199.9 },
  }));

  assert.equal(result.ok, true);
  assert.equal(result.items[0].price, 1599.95);
  assert.equal(result.items[0].lineTotal, 3199.9);
  assert.deepEqual(result.totals, { subtotal: 3199.9, delivery: 0, total: 3199.9, currency: 'ZAR' });
});

test('checkout rejects sizes that were not verified as available at the retailer', () => {
  const unavailableHeritageSize = validateAndQuoteOrder(payload({
    items: [{ productId: 'springboks-25-26-heritage-long-sleeve', qty: 1, size: 'M', color: 'Green/Gold' }],
    totals: { subtotal: 1799.9, delivery: 0, total: 1799.9 },
  }));
  assert.equal(unavailableHeritageSize.ok, false);
  assert.match(unavailableHeritageSize.error, /valid size/i);

  const unavailableProteasSize = validateAndQuoteOrder(payload({
    items: [{ productId: 'proteas-25-26-t20-match-jersey', qty: 1, size: 'S', color: 'Yellow/Green' }],
    totals: { subtotal: 1100, delivery: 85, total: 1185 },
  }));
  assert.equal(unavailableProteasSize.ok, false);
  assert.match(unavailableProteasSize.error, /valid size/i);

  const unavailableBafanaSize = validateAndQuoteOrder(payload({
    items: [{ productId: 'bafana-96-heritage-knit', qty: 1, size: 'L', color: 'Green/Black/Cream' }],
    totals: { subtotal: 1999, delivery: 0, total: 1999 },
  }));
  assert.equal(unavailableBafanaSize.ok, false);
  assert.match(unavailableBafanaSize.error, /valid size/i);
});
