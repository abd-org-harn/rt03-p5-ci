'use strict';
// Fake parcel shop: shipping fee in integer cents.
// Bands are upper limits in grams.
const BANDS = [
  { upTo: 1000, cents: 450 },
  { upTo: 2000, cents: 900 },
  { upTo: 5000, cents: 1350 },
];

function shippingFeeCents(grams) {
  if (!Number.isInteger(grams) || grams <= 0) throw new RangeError('grams must be a positive integer');
  const band = BANDS.find((b) => grams < b.upTo);
  return band ? band.cents : 2000;
}

module.exports = { shippingFeeCents };
