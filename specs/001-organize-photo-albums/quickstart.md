# Quickstart — Run the app locally

Prerequisites
- Node.js 18+ and npm

Install dependencies

```bash
npm install --save-dev vite
npm install sql.js
# Optional small helper for IndexedDB (or implement own wrapper)
npm install idb
```

Run development server

```bash
npx vite
```

Dev notes
- Open `http://localhost:5173` (default Vite port).
- Development entrypoint: `webapp/src/main.js` and `index.html`.
- To run E2E tests (Playwright), install `@playwright/test` and run:

```bash
npx playwright install --with-deps
npx playwright test
```

Build for production

```bash
npx vite build
```

Persistence notes
- The SQLite database file is persisted into IndexedDB; the app will
  initialize `sql.js`, restore DB from IndexedDB if present, or create a new
  DB for first-run imports.
