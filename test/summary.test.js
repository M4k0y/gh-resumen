'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { parseRepo, summarize, format, percentages } = require('../src/summary');

test('parseRepo acepta usuario/repo y URLs', () => {
  assert.deepStrictEqual(parseRepo('a/b').full, 'a/b');
  assert.strictEqual(parseRepo('https://github.com/a/b.git').full, 'a/b');
  assert.strictEqual(parseRepo('https://github.com/a/b/').full, 'a/b');
  assert.strictEqual(parseRepo('solo-un-nombre'), null);
  assert.strictEqual(parseRepo(''), null);
});

test('percentages ordena y redondea', () => {
  const p = percentages({ JS: 750, CSS: 250 });
  assert.deepStrictEqual(p, [{ name: 'JS', pct: 75 }, { name: 'CSS', pct: 25 }]);
  assert.deepStrictEqual(percentages({}), []);
});

const repo = { full_name: 'a/b', description: 'demo', stargazers_count: 5, forks_count: 1, open_issues_count: 2, license: null, pushed_at: '2024-01-01T00:00:00Z', archived: true, fork: false };
const now = Date.parse('2026-12-01T00:00:00Z');

test('summarize detecta avisos', () => {
  const s = summarize({ repo, languages: { JS: 1 }, commits: [{ commit: { author: { date: '2024-01-01T10:00:00Z' }, message: 'primero\ndetalle' } }] }, now);
  assert.ok(s.avisos.includes('Archivado'));
  assert.ok(s.avisos.includes('Sin licencia declarada'));
  assert.ok(s.avisos.some((a) => a.startsWith('Sin cambios desde hace')));
  assert.strictEqual(s.ultimosCommits[0].mensaje, 'primero');
});

test('format genera texto legible', () => {
  const s = summarize({ repo, languages: { JS: 1 }, commits: [] }, now);
  const t = format(s);
  assert.match(t, /a\/b/);
  assert.match(t, /Licencia: ninguna/);
  assert.match(t, /Avisos:/);
});
