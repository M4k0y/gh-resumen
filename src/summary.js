'use strict';
// Lógica pura: recibe datos ya descargados y devuelve el resumen.

function monthsBetween(iso, now) {
  const t = Date.parse(iso);
  return Number.isNaN(t) ? null : (now - t) / (1000 * 60 * 60 * 24 * 30.44);
}

function parseRepo(arg) {
  const m = /^(?:https?:\/\/github\.com\/)?([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/.exec(String(arg || '').trim());
  return m ? { owner: m[1], repo: m[2], full: m[1] + '/' + m[2] } : null;
}

function percentages(langs) {
  const total = Object.values(langs).reduce((a, b) => a + b, 0);
  if (!total) return [];
  return Object.entries(langs)
    .sort((a, b) => b[1] - a[1])
    .map(([name, bytes]) => ({ name, pct: Math.round((bytes / total) * 1000) / 10 }));
}

function summarize({ repo, languages, commits }, now = Date.now()) {
  const m = monthsBetween(repo.pushed_at, now);
  const avisos = [];
  if (repo.archived) avisos.push('Archivado');
  if (!repo.license) avisos.push('Sin licencia declarada');
  if (m !== null && m > 12) avisos.push('Sin cambios desde hace ' + Math.round(m) + ' meses');
  if (repo.fork) avisos.push('Es un fork');
  return {
    nombre: repo.full_name,
    descripcion: repo.description || '',
    estrellas: repo.stargazers_count,
    forks: repo.forks_count,
    issuesAbiertos: repo.open_issues_count,
    licencia: repo.license ? repo.license.spdx_id || repo.license.name : null,
    ultimaActividad: repo.pushed_at,
    lenguajes: percentages(languages || {}),
    ultimosCommits: (commits || []).slice(0, 5).map((c) => ({
      fecha: c.commit.author.date.slice(0, 10),
      mensaje: c.commit.message.split('\n')[0].slice(0, 80)
    })),
    avisos
  };
}

function format(s) {
  const L = [s.nombre, s.descripcion, ''];
  L.push('★ ' + s.estrellas + ' · forks ' + s.forks + ' · issues abiertos ' + s.issuesAbiertos);
  L.push('Licencia: ' + (s.licencia || 'ninguna'));
  L.push('Última actividad: ' + s.ultimaActividad.slice(0, 10));
  if (s.lenguajes.length) L.push('Lenguajes: ' + s.lenguajes.slice(0, 4).map((l) => l.name + ' ' + l.pct + '%').join(', '));
  if (s.ultimosCommits.length) { L.push('', 'Últimos commits:'); s.ultimosCommits.forEach((c) => L.push('  ' + c.fecha + '  ' + c.mensaje)); }
  if (s.avisos.length) L.push('', 'Avisos: ' + s.avisos.join('; '));
  return L.join('\n');
}

module.exports = { parseRepo, summarize, format, percentages };
