'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { shippingFeeCents } = require('../src/fee');

test('PC-FRD-1.AC1 a 500 g parcel costs 450 cents', () => {
  assert.strictEqual(shippingFeeCents(500), 450);
});

test('PC-FRD-1.AC2 a parcel of exactly 1000 g is in the first band', () => {
  assert.strictEqual(shippingFeeCents(1000), 450);
});

test('PC-FRD-1.AC3 a weight that is not a positive whole number is refused', () => {
  assert.throws(() => shippingFeeCents(0), RangeError);
  assert.throws(() => shippingFeeCents(1.5), RangeError);
});
