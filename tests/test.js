// Run with: node tests/test.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { score, LEVELS, QUESTIONS } = require('../samurai.js');
const root = path.join(__dirname, '..');

const cases = [
  [{ task: 'test', draft: 'me', output: 'rethink', check: 'corrected', explain: 'yes', ideas: 'mine' }, 4],
  [{ task: 'produce', draft: 'ai', output: 'some', check: 'clean', explain: 'partly', ideas: 'shared' }, 6],
  [{ task: 'produce', draft: 'ai', output: 'asis', check: 'no', explain: 'no', ideas: 'ai' }, 7],
  [{ task: 'spell', draft: 'me', output: 'some', check: 'skimmed', explain: 'yes', ideas: 'mine' }, 1],
  [{ task: 'critique', draft: 'ai', output: 'some', check: 'clean', explain: 'partly', ideas: 'ai' }, 6],
  [{ task: 'create', draft: 'both', output: 'some', check: 'corrected', explain: 'yes', ideas: 'shared' }, 5],
  // accepted unchecked, but the writer can explain it and the thinking was theirs: stays at the base level
  [{ task: 'words', draft: 'me', output: 'asis', check: 'no', explain: 'yes', ideas: 'mine' }, 2],
];
cases.forEach(([a, want], i) => assert.strictEqual(score(a).level, want, 'case ' + (i + 1)));

// every possible answer set gives a level from 1 to 7 and at least one reason
const OPTS = { task: ['spell', 'words', 'critique', 'test', 'create', 'produce'], draft: ['me', 'both', 'ai'], output: ['rethink', 'some', 'asis'], check: ['corrected', 'clean', 'skimmed', 'no'], explain: ['yes', 'partly', 'no'], ideas: ['mine', 'shared', 'ai'] };
let n = 0;
(function walk(i, a) {
  if (i === QUESTIONS.length) { const r = score(a); assert.ok(LEVELS[r.level], JSON.stringify(a)); assert.ok(r.why.length > 0); n++; return; }
  OPTS[QUESTIONS[i]].forEach(v => walk(i + 1, Object.assign({}, a, { [QUESTIONS[i]]: v })));
})(0, {});
assert.strictEqual(n, 6 * 3 * 3 * 4 * 3 * 3);

// the form offers exactly the options the scoring rule knows
for (const page of ['index.html', 'extension/popup.html']) {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  for (const q of QUESTIONS) {
    const found = [...html.matchAll(new RegExp('name="' + q + '"[^>]*value="([^"]+)"', 'g'))].map(m => m[1]);
    assert.deepStrictEqual(found, OPTS[q], page + ' ' + q);
  }
  assert.ok(!/https?:\/\/fonts\.|<script(?![^>]*src="samurai\.js")/.test(html), page + ' loads nothing else');
}
// the extension carries identical copies of the shared files
for (const f of ['samurai.js', 'style.css']) assert.strictEqual(fs.readFileSync(path.join(root, f), 'utf8'), fs.readFileSync(path.join(root, 'extension', f), 'utf8'), f + ' copy differs');
const m = JSON.parse(fs.readFileSync(path.join(root, 'extension/manifest.json'), 'utf8'));
assert.strictEqual(m.manifest_version, 3); assert.ok(!m.permissions && !m.host_permissions, 'no permissions');
console.log('all checks passed (' + n + ' answer sets)');
