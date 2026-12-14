'use strict';
// P5 case 4, matrix builds. Run in several time zones (env TZ); PC-FRD-4.AC1 fails where the local date differs.
const test = require('node:test');
const assert = require('node:assert');
const { dueDate, lateFeeCents } = require('./due');

test('PC-FRD-4.AC1 an invoice at 22:30 UTC on 14 Dec is due on 28 Dec', () => {
  assert.strictEqual(dueDate('2026-12-14T22:30:00Z'), '2026-12-28');
});

test('PC-FRD-4.AC2 a late invoice gets a 500 cent fee', () => {
  assert.strictEqual(lateFeeCents(3), 500);
  assert.strictEqual(lateFeeCents(0), 0);
});
