# OpenReal Marketing Command Center

A local, investor-grade dashboard for the **Hermes / Paperclip** marketing
automation system. It visualizes the daily content pipeline that produces
**one image post and one video post per day**:

```
Research → Writer → Visual Prompt → Creative → Publishing/Scheduling → Performance Review
```

The UI is a premium institutional fintech dashboard: dark navy background,
glassmorphism cards, cyan/blue highlights, a subtle 3D perspective grid, and
clean, controlled typography.

---

## Quick start

```bash
cd dashboard
npm install      # installs Next.js, Tailwind, Recharts, better-sqlite3
npm run dev      # seeds the SQLite DB, then starts the dev server
```

Then open **http://localhost:3000**.

> `npm run dev` runs `db/seed.mjs` first (via the `predev` hook), which creates
> and populates `data/dashboard.db`. To reseed manually: `npm run seed`.

Production build:

```bash
npm run build && npm start
```

---

## What's on the dashboard

| # | Panel | Source |
|---|-------|--------|
| 1 | **Daily automation status** — cycle date, stage progress, error count | DB (`pipeline_runs`, `agent_stages`, `logs`) |
| 2 | **Agent pipeline cards** — 6 stages with live status | DB (`agent_stages`) |
| 3 | **Today's image post preview** — rendered asset + LinkedIn copy | `outputs/images/`, `outputs/posts/` |
| 4 | **Today's video post preview** — playable video + Instagram caption | `outputs/videos/`, `outputs/posts/` |
| 5 | **Content calendar** — scheduled & published posts | DB (`posts`) |
| 6 | **Brand compliance panel** — tone / visual identity checks | Live scan of today's copy |
| 7 | **OpenReal legal/compliance panel** — regulated-language controls | Live scan of today's copy |
| 8 | **Logs & errors panel** | `logs/` files or DB (`logs`) |
| 9 | **Performance metrics panel** — impressions/engagement (Recharts) | DB (`metrics`) |
| 10 | **Cost & token usage panel** — spend by day & agent (Recharts) | DB (`costs`) |

**Every panel falls back to realistic mock data** if the underlying files or DB
rows are missing — the dashboard always renders.

---

## How it reads your content

The dashboard reads from the automation's output folders. By default it looks
**one directory up** from `dashboard/` (i.e. the project root), since that's
where Hermes/Paperclip writes:

```
outputs/posts/      → daily post packages (.md)  → topic + LinkedIn/Instagram copy
outputs/images/     → rendered image assets (.png/.jpg)
outputs/videos/     → rendered video assets (.mp4/.mov/.webm)
outputs/prompts/    → visual prompt artifacts (optional)
outputs/review/     → performance review artifacts (optional)
logs/               → run logs (.log/.txt/.jsonl)
```

- **Today** is fixed to `2026-06-29` to match the seeded sample content.
  Override with `DASHBOARD_TODAY` (see below).
- Files whose names contain the operating date are matched first; otherwise the
  most recently modified file in the folder is used.
- Post packages are parsed by their `## N. Section` headings (e.g.
  `## 3. LinkedIn Post`, `## 4. Instagram Caption`).
- Media outside `/public` is served safely through `/api/media`, which validates
  every path stays within the content root (no directory traversal) and supports
  HTTP range requests so videos stream.

### Configuration (`.env.local`, optional)

```bash
# Point the dashboard at a different content root (defaults to ../ from dashboard/)
CONTENT_ROOT=/absolute/path/to/openreal-hermes-posts

# Change the operating date used for "today"
DASHBOARD_TODAY=2026-06-29
```

---

## Compliance engine

The brand and legal panels are **not** static — they run live regex-based rule
scans against the day's published copy (`lib/compliance.js`). The OpenReal legal
controls enforced:

- **No guaranteed returns**
- **No broker / exchange / marketplace wording**
- **No unrealistic investment claims**
- **No public sensitive asset details**
- **No misleading tokenization language**
- **Institutional & controlled brand tone**

Each rule reports pass/fail, a severity, and the matched evidence when it fails.
High-severity failures flip the panel status to `fail`; lower-severity ones to
`warn`.

---

## Project structure

```
dashboard/
├── app/
│   ├── api/media/route.js   # safe media streaming (images/video) from outputs/
│   ├── globals.css          # institutional theme: glass, 3D grid, cyan accents
│   ├── layout.js
│   └── page.js              # assembles all 10 panels
├── components/              # reusable React components
│   ├── ui.jsx               # Card, Badge, StatusDot, Stat, ProgressBar
│   ├── Header.jsx
│   ├── DailyStatus.jsx
│   ├── AgentPipeline.jsx
│   ├── PostPreview.jsx
│   ├── ContentCalendar.jsx
│   ├── CompliancePanel.jsx
│   ├── LogsPanel.jsx
│   ├── PerformancePanel.jsx / MetricsChart.jsx   # Recharts
│   └── CostPanel.jsx / CostChart.jsx             # Recharts
├── lib/
│   ├── paths.js             # content-root + folder resolution
│   ├── files.js             # safe file reads + markdown parsing
│   ├── compliance.js        # brand + legal rule engine
│   ├── db.js                # better-sqlite3 connection (read-only)
│   └── data.js              # aggregates files + DB, with mock fallbacks
├── db/
│   ├── schema.sql           # SQLite schema
│   └── seed.mjs             # idempotent seed (runs on predev)
└── data/dashboard.db        # generated SQLite database (gitignored)
```

---

## Tech stack

- **Next.js 14** (App Router, React Server Components)
- **Tailwind CSS** (custom institutional theme)
- **SQLite** via `better-sqlite3`
- **Recharts** for performance & cost charts

## Notes

- The DB is opened read-only by the app; all writes happen in the seed script.
- `data/dashboard.db` is gitignored and regenerated from `db/schema.sql` +
  `db/seed.mjs`, so it's always reproducible.
- This is an MVP focused on a working, self-contained local dashboard.
