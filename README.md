# Rick and Morty Explorer

A production-hardened React SPA for browsing Rick and Morty characters with live
filters, theme switching, and English/Russian localization.

## Stack

- React 19 + TypeScript + Vite
- React Router
- TanStack Query
- i18next / react-i18next
- Vitest + Testing Library
- Playwright for browser E2E tests

## Local development

```bash
npm install
npm run dev
```

The app uses the public Rick and Morty API by default. You can override runtime
configuration through environment variables described in `.env.example`.

## Scripts

```bash
npm run dev
npm run lint
npm run test:run
npm run test:e2e
npm run build
npm run check
npm run test:all
```

## Environment variables

Copy `.env.example` to `.env` when you need local overrides.

- `VITE_API_BASE_URL`
  Base URL for the character API. Defaults to the public Rick and Morty API.
- `VITE_APP_ENV`
  Logical app environment for monitoring and diagnostics, for example
  `development`, `staging`, or `production`.
- `VITE_MONITORING_ENABLED`
  Enables runtime error reporting when set to `true`.
- `VITE_SENTRY_DSN`
  Optional Sentry DSN used when monitoring is enabled.

## Quality gates

The repository is expected to stay green on:

- `npm run lint`
- `npm run test:run`
- `npm run test:e2e`
- `npm run build`

## Deployment notes

This project is host-agnostic, but the deployment target must support:

- serving the built `dist/` directory
- SPA route fallback to `index.html`
- Vite `VITE_*` environment variables at build time

## Production checklist

See [docs/production-checklist.md](docs/production-checklist.md) for release
verification steps.
