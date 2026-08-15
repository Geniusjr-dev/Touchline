# Touchline — Design Prototype

A clickable preview of the Touchline grassroots live-scores app: matches home and the
match-centre tabs (Facts, Stats, Lineup, H2H, Table). Sample data only — no backend.

## Run locally
    npm install
    npm run dev

## Build
    npm run build      # outputs to dist/

## Deploy to Vercel
    npm i -g vercel    # if not installed
    vercel             # follow prompts, or:
    vercel --prod

Vite + React. Tailwind is loaded via CDN in index.html, so no build config is needed.
