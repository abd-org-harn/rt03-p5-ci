'use strict';
// P5 case 2, node:test. Several instances per criterion ID from a loop.
const test = require('node:test');
const assert = require('node:assert');
const { bandFeeCents } = require('./band');

const BANDS = [[500, 450], [1500, 900], [2500, 1350]]; // the 2500 g instance fails (seeded bug)

// AC1: the parameter is in the test name, so each instance has its own name.
for (const [grams, cents] of BANDS) {
  test(`PC-NODE-2.AC1 a ${grams} g parcel costs ${cents} cents`, () => assert.strictEqual(bandFeeCents(grams), cents));
}

// AC2: every instance passes.
for (const bad of [0, -1, 1.5]) {
  test(`PC-NODE-2.AC2 weight ${bad} is refused`, () => assert.throws(() => bandFeeCents(bad), RangeError));
}

// AC3: the same name for every instance (no parameter in the name); one instance fails.
for (const [grams, cents] of BANDS) {
  test('PC-NODE-2.AC3 band fee matches the price list', () => assert.strictEqual(bandFeeCents(grams), cents));
}
