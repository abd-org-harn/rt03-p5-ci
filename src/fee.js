'use strict';
// Fake parcel shop: shipping fee in integer cents.
// Seeded bug for PC-FRD-1.AC2: a parcel of exactly 1000 g should be in the first band.
const BANDS = [
  { upTo: 1000, cents: 450 },
  { upTo: 2000, cents: 900 },
  { upTo: 5000, cents: 1350 },
];

function shippingFeeCents(grams) {
  if (!Number.isInteger(grams) || grams <= 0) throw new RangeError('grams must be a positive integer');
  for (const b of BANDS) if (grams < b.upTo) return b.cents;
  return 2000;
}

module.exports = { shippingFeeCents };
