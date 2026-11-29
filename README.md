# Hallownest Archive

A Hollow Knight wiki built with React, React Router and Tailwind CSS. All content is read live from the Hollow Knight Wiki through its public MediaWiki JSON API.

## Run it

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

## Build and deploy

```bash
npm run build
```

Deploy to Vercel by importing the repository. `vercel.json` already rewrites every path to `index.html` so deep links such as `/bosses/False%20Knight` work after a refresh.

## Changing the API address

The endpoint defaults to `https://hollowknight.wiki/mw/api.php`. To use another one, copy `.env.example` to `.env` and edit `VITE_WIKI_API_URL`.

## Structure

```
src/
  config/      section definitions (which wiki category feeds which page)
  services/    api.js (requests and caching), parsePage.js (wiki HTML to data), urls.js
  hooks/       useAsync, useSummaries, useDocumentTitle, useVisitCounter
  utils/       decor.js (tilt, sticker and shuffle helpers for the card decorations)
  context/     favourites stored in localStorage
  components/  layout/, ui/, and the feature components (cards, filters, article body)
  pages/       Home, ListPage, DetailPage, Favourites, Wander, NotFound
```
