# Northstar

Calm personal astrology workspace — natal chart, daily sky, private journal, and current transits. Working name is **Northstar** (easy to rename via `src/lib/brand.ts`).

Planetary positions come from **circular-natal-horoscope-js** (ephemeris-backed). The app never invents the sky with an LLM.

## Requirements

- Node.js 20+
- npm 10+

## Run locally

```bash
cd northstar
npm install
cp .env.example .env.local   # optional — add OPENAI_API_KEY for live AI
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Styling uses **Tailwind CSS v4** via `@tailwindcss/postcss` (listed in `dependencies`, not only `devDependencies`) plus plain `src/app/base.css`. A full `npm install` is required — do not use `--omit=dev` / production-only installs for local development. If the UI looks unstyled, delete `.next` and restart `npm run dev` (avoid running multiple Next servers against the same folder).

Production build:

```bash
npm run build
npm start
```

## Environment variables

| Variable | Required | Where | Purpose |
|---|---|---|---|
| `OPENAI_API_KEY` | No | Server only (`.env.local` / Coolify) | Live chart/journal interpretation |
| `OPENAI_MODEL` | No | Server only | Defaults to `gpt-4o-mini` |
| `HOSTNAME` | No | Server | Set `0.0.0.0` in containers so the app listens on all interfaces |
| `PORT` | No | Server | Defaults to `3000` |

Never put API keys in client components. Interpretation runs through `/api/interpret`.

## Deploy with Coolify (Docker)

Northstar ships a multi-stage `Dockerfile` using Next.js `output: "standalone"`.

1. In Coolify, create a new resource → **GitHub** → select `thmgarnier/northstar`.
2. Branch: `cursor/northstar-app-8cef` (or `main` after merge).
3. Build pack: **Dockerfile** (Coolify should detect `./Dockerfile`).
4. Port: **3000**.
5. Environment variables (optional):
   - `OPENAI_API_KEY` — enable live AI interpretations
   - `OPENAI_MODEL` — e.g. `gpt-4o-mini`
   - `HOSTNAME=0.0.0.0` — recommended in Coolify/containers (also set in the image)
6. Deploy. Health-check path can be `/today` or `/`.

Local image check (when Docker is available):

```bash
docker build -t northstar .
docker run --rm -p 3000:3000 -e HOSTNAME=0.0.0.0 northstar
```

## Modes

- **Charts / transits** — always live calculations (no API key).
- **AI interpretation** — live when `OPENAI_API_KEY` is set; otherwise a labeled **demo** response assembled from calculated placements.
- **Journal** — stored in `localStorage`; sent to AI only with an explicit per-request opt-in.
- **Unknown birth time** — Ascendant/houses marked uncertain; noon is never presented as definitive angles.

## Main routes

| Path | Feature |
|---|---|
| `/today` | Daily dashboard |
| `/chart` | Natal wheel, planets, aspects, interpretation |
| `/explore` | Signs / houses / aspects glossary |
| `/journal` | Private journal |
| `/transits` | Standalone current sky (no onboarding) |
| `/profile` | Birth data & privacy |
| `/onboarding` | First-run setup |

## Architecture

- `src/lib/calc` — ephemeris calculation interface
- `src/lib/ai` — replaceable server-side interpretation (+ demo fallback)
- `src/lib/storage` — on-device profile & journal
- `src/components` — UI shell and feature views
- `src/app/api/*` — chart, transits, interpret APIs

## Rename

Edit `src/lib/brand.ts` (`APP_NAME`, `APP_SLUG`, tagline). Storage key derives from `APP_SLUG`.
