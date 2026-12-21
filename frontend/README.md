# DATAVISTA Frontend Prototype

A working React + Vite + JavaScript + React Router prototype for the **DATAVISTA** college event website, styled with plain CSS and ready for deployment to Vercel.

## Quick Start

```bash
npm install
npm run dev
```

Build for production (outputs to `dist/`):

```bash
npm run build
npm run preview
```

## Optional API Configuration

Copy `.env.example` to `.env` if you want to connect the events listing and detail pages to a Render API:

```env
VITE_API_BASE_URL=https://your-render-api.onrender.com
```

When `VITE_API_BASE_URL` is configured, `src/api/eventsApi.js` fetches:
- `GET /events`
- `GET /events/{eventId}`

When `VITE_API_BASE_URL` is unset, the app automatically uses the bundled sample data in `src/data/` so the prototype works with zero credentials.

## Sample Data & Replacing Assets

- `src/data/events.js` — sample events (open, full, and closed examples)
- `src/data/editions.js` — sample past editions by year
- `src/data/gallery.js` — reusable gallery slide items
- `src/data/participants.js` — baseline sample rows for the Demo Organizer View

## Demo Storage

Only the demo student session and sample registrations are stored in `localStorage`. Password fields are never stored, no emails are sent, and Google sign-in is intentionally excluded from this prototype.

## Vercel Deployment

`vercel.json` includes a catch-all SPA rewrite so direct links (such as `/events/data-sprint`) and page refreshes resolve to `index.html`.

1. Push the repository to GitHub (or import into Vercel).
2. Set the build command to `npm run build` and the output directory to `dist`.
3. Optionally add `VITE_API_BASE_URL` under Environment Variables.
