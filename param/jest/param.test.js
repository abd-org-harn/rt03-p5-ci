'use strict';
// P5 case 2, Jest test.each. Several instances per criterion ID.
const { bandFeeCents } = require('./band');

const BANDS = [[500, 450], [1500, 900], [2500, 1350]]; // the 2500 g instance fails (seeded bug)

describe('fee bands', () => {
  // AC1: placeholders put the parameters in each instance's name.
  test.each(BANDS)('PC-JEST-2.AC1 a %i g parcel costs %i cents', (grams, cents) => {
    expect(bandFeeCents(grams)).toBe(cents);
  });
  // AC2: every instance passes.
  test.each([[0], [-1], [1.5]])('PC-JEST-2.AC2 weight %p is refused', (bad) => {
    expect(() => bandFeeCents(bad)).toThrow(RangeError);
  });
  // AC3: no placeholder, so every instance has the same name; one instance fails.
  test.each(BANDS)('PC-JEST-2.AC3 band fee matches the price list', (grams, cents) => {
    expect(bandFeeCents(grams)).toBe(cents);
  });
});
