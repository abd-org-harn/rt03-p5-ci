'use strict';
// Guard (a) for P5 case 1: builds the JUnit report in a SEPARATE STEP after the tests, from the runner's own TAP
// output file. Node built-ins only. Usage: node ci/tap-to-junit.js <raw.tap> > junit-from-tap.xml
const fs = require('node:fs');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const lines = fs.readFileSync(process.argv[2], 'utf8').split('\n');
const cases = [];
for (let i = 0; i < lines.length; i++) {
  const m = /^(\s*)(not ok|ok) \d+ - (.*?)(?: # (SKIP|TODO)\b.*)?$/.exec(lines[i]);
  if (!m) continue;
  let isSuite = false;
  for (let k = i + 1; k < lines.length && k < i + 6; k++) if (/^\s*type: 'suite'/.test(lines[k])) isSuite = true;
  if (isSuite) continue;
  cases.push({ name: m[3], status: m[4] ? 'skipped' : m[2] === 'ok' ? 'passed' : 'failed' });
}
const fail = cases.filter((c) => c.status === 'failed').length;
const skip = cases.filter((c) => c.status === 'skipped').length;
const out = ['<?xml version="1.0" encoding="utf-8"?>',
  `<testsuites tests="${cases.length}" failures="${fail}" skipped="${skip}" source="tap-to-junit">`];
for (const c of cases) {
  if (c.status === 'passed') out.push(`\t<testcase name="${esc(c.name)}" classname="tap"/>`);
  else if (c.status === 'skipped') out.push(`\t<testcase name="${esc(c.name)}" classname="tap"><skipped/></testcase>`);
  else out.push(`\t<testcase name="${esc(c.name)}" classname="tap"><failure message="not ok in TAP"/></testcase>`);
}
out.push('</testsuites>');
process.stdout.write(`${out.join('\n')}\n`);
