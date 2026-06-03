# Arul Health — Channel Analysis Platform

An interactive web platform for evaluating cancer non-profit organizations as customer-acquisition channels for Arul Health. Per-org profiles, IMPACT-framework scoring, live CAC/LTV/ROI projections, and sensitivity analysis.

## Run locally

The platform is a static single-page app. It uses React/Tailwind/Recharts via CDN, so **no build step or `npm install` is required**.

```bash
cd /Users/kanayamehta/arul-health-channel-platform
python3 server.py 8000
```

Then open <http://localhost:8000> in your browser. (The bundled `server.py` is a tiny no-cache static server — same as `python3 -m http.server` but tells the browser not to cache module imports, so edits to `src/*` show up on reload.)

Alternative one-liners if Python's busy:

```bash
# Node (if installed)
npx serve

# PHP
php -S localhost:8000
```

> **Why not just double-click `index.html`?** Browsers block ES-module imports over the `file://` protocol. A local server is required.

## Deploy to Vercel / Netlify

This is a static site — drag the entire folder into the Vercel or Netlify dashboard, or:

```bash
# Vercel
npx vercel --prod

# Netlify
npx netlify deploy --prod --dir .
```

No build step needed. Both will host it directly.

## What's inside

| Page | What it shows |
|---|---|
| **Dashboard** | Portfolio KPIs (patients, revenue, profit, LTV/CAC), top-10 profit bar chart, LTV-vs-CAC scatter, strategic-picks ranked table |
| **Channels** | Sortable / filterable table of all 24 orgs. Click a row → channel detail |
| **Channel detail** | Per-org profile: 990 financials, hospital affiliation, leadership, status, full scoring radar, 3-yr year-by-year projection chart, conversion-funnel visualization, source URLs |
| **Assumptions** | Every input as a slider; instant recompute everywhere. Persists to localStorage |
| **Ranked recs** | Orgs grouped by recommendation tier (PURSUE / REACTIVATE / MAINTAIN / ENGAGE / DEPRIORITIZE / DECLINED) |
| **Sensitivity** | How portfolio profit moves as each input flexes. Tornado chart shows what matters most |
| **Cold list** | 8 silent orgs with specific re-engagement hooks |

## Architecture

```
arul-health-channel-platform/
├── index.html              # Shell + CDN imports (React, Tailwind, Recharts)
├── src/
│   ├── app.js              # Router + view switcher
│   ├── data.js             # 24 orgs + scoring + defaults + recommendations
│   ├── calc.js             # Pure calculation engine (mirrors xlsx)
│   ├── store.js            # Assumptions store w/ localStorage
│   ├── styles.css          # Custom styles beyond Tailwind
│   ├── components/         # Shared UI (Card, KPI, badges, sliders, layout)
│   └── views/              # One file per page
└── README.md
```

**No framework, no build, no Node, no `node_modules`.**
Everything loads from CDN (esm.sh) at runtime — first load is ~1-2 seconds while the libraries arrive, then everything is instant and cached.

## Data sources

All financials and reach numbers are sourced from public records:

- ProPublica Nonprofit Explorer (Form 990 financial data)
- GuideStar / Candid
- Charity Navigator (ratings)
- Org websites (programs, leadership, hospital affiliations)
- Internal: Gmail outreach threads, Granola meeting notes (status / engagement)

Click any org → "Sources" section at the bottom shows the exact URLs for that org.

## Customizing

- **Add a new org**: append to `ORGS` in `src/data.js`. Include scoring, financials, reach, status.
- **Add a new assumption**: add to `DEFAULT_ASSUMPTIONS` in `src/data.js`, wire into `metricsFor()` in `src/calc.js`, add a `<Slider>` in `src/views/assumptions.js`.
- **Add a new view**: create file in `src/views/`, import in `src/app.js`, add to `NAV` array in `src/components/layout.js`.

## Auto-refresh data from comms

The platform ships with a refresh agent — see [REFRESH.md](./REFRESH.md). In any Claude session, run:

```
/refresh-channels
```

The agent sweeps Gmail / Granola / Calendar for activity on every tracked channel, shows you a diff, and applies the updates after your confirmation. It bumps engagement on cold orgs that replied, marks meetings that happened, and updates reach when orgs disclose actual numbers.

## Reset to defaults

Open the Assumptions page → click "Reset to defaults". This clears your localStorage tweaks.

Or in DevTools console:
```js
localStorage.removeItem('arul-channel-assumptions-v1'); location.reload();
```

## Caveats

- Two orgs have data gaps (NBCR, Heartwood) — financial cells show "Not on ProPublica" and are flagged.
- Reach numbers are estimates unless explicitly disclosed in 990 Schedule O or annual report — each is sourced inline.
- Two orgs (Equal Hope, Heartwood) serve uninsured/underserved populations — flagged with pricing mismatch warning.
- One Mission explicitly opted out of channel role — shown as DECLINED.
