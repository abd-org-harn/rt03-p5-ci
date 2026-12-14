'use strict';
// P5 case 3, flaky reruns. PC-FRD-3.AC1 fails on attempt 1 of a workflow run and passes on any later attempt,
// like a test that depends on a slow outside service. RUN_ATTEMPT is github.run_attempt.
const test = require('node:test');
const assert = require('node:assert');

test('PC-FRD-3.AC1 the courier quote arrives in time', () => {
  const attempt = Number(process.env.RUN_ATTEMPT || '1');
  assert.ok(attempt > 1, `simulated timeout on attempt ${attempt}`);
});

test('PC-FRD-3.AC2 a quote is shown in whole cents', () => {
  assert.strictEqual(Number.isInteger(1250), true);
});
