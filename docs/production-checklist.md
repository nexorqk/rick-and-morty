# Production Checklist

## Pre-release

- `npm ci`
- `npm run check`
- `npm run test:e2e`
- verify the production build uses the intended `VITE_API_BASE_URL`
- verify monitoring env vars are correct for the target environment

## Manual browser checks

- list page loads and fetches characters
- filters update the URL and results
- details page opens from a card and direct URL
- language toggle persists across reload
- theme toggle persists across reload
- not-found route renders correctly
- translated labels remain accessible and keyboard reachable

## Deployment checks

- SPA fallback is configured for deep links
- no console errors on first render
- network failures show a user-safe error state
- runtime monitoring receives test events in non-local environments
