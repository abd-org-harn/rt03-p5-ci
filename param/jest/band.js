'use strict';
// Fake band fee in integer cents. Seeded bug: the third band (2001-5000 g) gives 1300 instead of 1350.
function bandFeeCents(grams) {
  if (!Number.isInteger(grams) || grams <= 0) throw new RangeError('grams must be a positive integer');
  if (grams <= 1000) return 450;
  if (grams <= 2000) return 900;
  if (grams <= 5000) return 1300;
  return 2000;
}
module.exports = { bandFeeCents };
