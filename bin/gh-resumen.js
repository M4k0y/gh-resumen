#!/usr/bin/env node
'use strict';
const { parseRepo, summarize, format } = require('../src/summary');

async function get(url) {
  const r = await fetch(url, { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'gh-resumen' } });
  if (r.status === 404) throw new Error('Repositorio no encontrado.');
  if (r.status === 403) throw new Error('Límite de la API de GitHub (60 consultas/hora sin token). Prueba más tarde.');
  if (!r.ok) throw new Error('GitHub respondió ' + r.status);
  return r.json();
}

async function main() {
  const args = process.argv.slice(2);
  const json = args.includes('--json');
  const target = parseRepo(args.find((a) => !a.startsWith('--')));
  if (!target) {
    console.error('Uso: gh-resumen <usuario/repo | URL> [--json]');
    process.exit(2);
  }
  const base = 'https://api.github.com/repos/' + target.full;
  const [repo, languages, commits] = await Promise.all([get(base), get(base + '/languages'), get(base + '/commits?per_page=5')]);
  const s = summarize({ repo, languages, commits });
  console.log(json ? JSON.stringify(s, null, 2) : format(s));
}

main().catch((e) => { console.error('Error: ' + e.message); process.exit(1); });
