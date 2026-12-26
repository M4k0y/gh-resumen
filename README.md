# gh-resumen

[![Tests](https://github.com/M4k0y/gh-resumen/actions/workflows/tests.yml/badge.svg)](https://github.com/M4k0y/gh-resumen/actions/workflows/tests.yml)

A short summary of a GitHub repository in your terminal: stars, forks, open issues, license, languages, last 5 commits and warnings (archived, no license, inactive, fork). No token and no dependencies. Node 18 or later.

*"Resumen" is Spanish for summary. The command output is in Spanish.*

## Use it

```bash
npx github:M4k0y/gh-resumen anthropics/skills
npx github:M4k0y/gh-resumen https://github.com/user/repo --json
```

## Limits

- Public repositories only.
- The GitHub API allows 60 requests an hour without a token, and each summary uses 3.

Tests: `npm test`.

## About

I built it with help from Claude. More of my work: **[m4k0y.github.io](https://m4k0y.github.io)**

MIT license.
