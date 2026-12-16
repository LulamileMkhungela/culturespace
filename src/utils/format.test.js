import test from 'node:test';
import assert from 'node:assert/strict';
import { formatPrice, fromMinorUnits, toMinorUnits } from './format.js';

test('converts ZAR prices to minor units without floating point loss', () => {
  assert.equal(toMinorUnits(1599.95), 159995);
  assert.equal(toMinorUnits(1799.9), 179990);
  assert.equal(fromMinorUnits(179990), 1799.9);
});

test('formats cents only when a price contains cents and preserves whole-rand display', () => {
  assert.equal(formatPrice(1599.95), 'R 1\u00a0599,95');
  assert.equal(formatPrice(1799.9), 'R 1\u00a0799,90');
  assert.equal(formatPrice(1100), 'R 1\u00a0100');
});
