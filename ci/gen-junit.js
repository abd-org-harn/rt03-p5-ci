'use strict';
// P5 case 6: writes a fake JUnit XML report of about <bytes> bytes to stdout. Fake data only. Deterministic
// (seeded PRNG), with stack traces and log lines holding random hex IDs so it compresses about like a real report.
// Usage: node ci/gen-junit.js <bytes> [seed]
const target = Number(process.argv[2]);
let seed = Number(process.argv[3] || 7) >>> 0;
const rnd = () => { seed = (seed + 0x6d2b79f5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const hex = (n) => Array.from({ length: n }, () => Math.floor(rnd() * 16).toString(16)).join('');
const WORDS = ['parcel', 'fee', 'band', 'label', 'courier', 'quote', 'invoice', 'refund', 'zone', 'weight', 'cents', 'tracking', 'address', 'customs', 'surcharge', 'discount', 'returns', 'pickup', 'locker', 'insurance'];
const out = ['<?xml version="1.0" encoding="utf-8"?>', '<testsuites>'];
let size = out.join('\n').length;
let suiteNo = 0;
let tests = 0;
let failures = 0;
const push = (s) => { out.push(s); size += s.length + 1; };
while (size < target - 200) {
  suiteNo += 1;
  push(`\t<testsuite name="${pick(WORDS)} ${pick(WORDS)} suite ${suiteNo}" tests="20" time="${(rnd() * 3).toFixed(3)}" hostname="runner-${hex(6)}">`);
  for (let i = 0; i < 20 && size < target - 200; i++) {
    tests += 1;
    const name = `PC-GEN-${suiteNo}.AC${i + 1} ${pick(WORDS)} ${pick(WORDS)} ${pick(WORDS)} case ${hex(4)}`;
    const attrs = `name="${name}" classname="gen.${pick(WORDS)}.${pick(WORDS)}" time="${(rnd() * 0.5).toFixed(4)}" file="/home/runner/work/app/app/test/${pick(WORDS)}_${suiteNo}.test.js"`;
    const lines = [];
    if (rnd() < 0.05) {
      failures += 1;
      lines.push(`\t\t\t<failure type="AssertionError" message="expected ${Math.floor(rnd() * 5000)} to equal ${Math.floor(rnd() * 5000)}">`);
      for (let k = 0; k < 12; k++) lines.push(`    at ${pick(WORDS)}${pick(WORDS)} (/home/runner/work/app/app/src/${pick(WORDS)}.js:${Math.floor(rnd() * 400)}:${Math.floor(rnd() * 80)})`);
      lines.push('\t\t\t</failure>');
    }
    if (rnd() < 0.6) {
      lines.push('\t\t\t<system-out><![CDATA[');
      const n = 2 + Math.floor(rnd() * 10);
      for (let k = 0; k < n; k++) lines.push(`2026-12-14T16:${String(Math.floor(rnd() * 60)).padStart(2, '0')}:${String(Math.floor(rnd() * 60)).padStart(2, '0')}.${hex(3)}Z INFO ${pick(WORDS)} request ${hex(16)} took ${Math.floor(rnd() * 900)} ms for ${pick(WORDS)} ${hex(8)}`);
      lines.push(']]></system-out>');
    }
    if (lines.length) { push(`\t\t<testcase ${attrs}>`); lines.forEach(push); push('\t\t</testcase>'); } else push(`\t\t<testcase ${attrs}/>`);
  }
  push('\t</testsuite>');
}
push(`\t<!-- tests ${tests} -->`);
push(`\t<!-- fail ${failures} -->`);
push('</testsuites>');
process.stdout.write(`${out.join('\n')}\n`);
