# gh-resumen

Resumen de un repositorio de GitHub en el terminal. Usa la API pública, sin token ni dependencias.

```
node bin/gh-resumen.js anthropics/skills
node bin/gh-resumen.js https://github.com/usuario/repo --json
```

Muestra estrellas, forks, issues abiertos, licencia, última actividad, lenguajes, últimos 5 commits y avisos (archivado, sin licencia, inactivo, fork).

Requisitos: Node 18 o superior. Límite de la API pública: 60 consultas por hora.

Tests: `npm test`.

Licencia: MIT.
