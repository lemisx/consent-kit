# Contributing to `consent-kit`

Contributions, new locales, and accessibility improvements are welcome!

## Development

```bash
npm install
npm run check   # typecheck + eslint + vitest + tsc + esbuild bundle
```

## Guidelines

- Maintain **zero runtime dependencies** and keep the gzipped browser bundle under 8 KB.
- Keep all styles inside Shadow DOM so host pages are never affected.
- Add tests in `tests/` for any new consent signal, storage behavior, or UI interaction.
