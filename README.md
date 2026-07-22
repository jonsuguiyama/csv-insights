# CSV Insights

Upload a CSV, get instant charts. Sign in with GitHub or Google, drop in a
file (or pick one of three sample datasets), and the dashboard builds a
bar chart, a trend line, and summary stats automatically — no manual
column mapping.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, TypeScript, Turbopack)
- [Auth.js v5](https://authjs.dev) — GitHub + Google OAuth, JWT sessions (no database)
- [shadcn/ui](https://ui.shadcn.com) (Base UI + Tailwind v4) and [next-themes](https://github.com/pacocoursey/next-themes) for light/dark mode
- [Recharts](https://recharts.org) for the charts
- [Papa Parse](https://www.papaparse.com) for CSV parsing — entirely client-side, nothing is uploaded to a server

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The landing page and
`/login` work immediately; `/dashboard` requires a signed-in session (see
below).

### OAuth setup

1. Generate a session secret and put it in `.env.local`:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```

   → `AUTH_SECRET=...`

2. **GitHub**: create an OAuth App at
   [github.com/settings/developers](https://github.com/settings/developers)
   with callback URL `http://localhost:3000/api/auth/callback/github`.
   Put the client ID/secret in `AUTH_GITHUB_ID` / `AUTH_GITHUB_SECRET`.

3. **Google**: create an OAuth client at
   [console.cloud.google.com/apis/credentials](https://console.cloud.google.com/apis/credentials)
   with callback URL `http://localhost:3000/api/auth/callback/google`.
   Put the client ID/secret in `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET`.

See `.env.example` for the full list of variables.

## Project structure

```text
app/
  page.tsx            # public landing page
  login/              # OAuth sign-in
  dashboard/           # protected — upload/sample picker, charts, preview table
  api/auth/[...nextauth]/  # Auth.js route handler
components/
  landing/            # landing page sections
  dashboard/           # uploader, sample picker, preview table, shell
  charts/             # recharts wrappers (bar, line, stat tile, tooltip)
  ui/                 # shadcn/ui primitives
  auth/               # OAuth sign-in buttons
lib/
  auth.ts             # Auth.js config
  csv/                # parsing + column-type inference + auto-insights
  sample-datasets.ts  # metadata for the 3 bundled sample CSVs
  actions/            # server actions (sign in/out)
types/
  csv.ts              # shared CSV/insights types
proxy.ts              # route protection (Next 16's renamed middleware)
public/sample-data/   # the 3 sample CSVs
```

## How the auto-charts work

`lib/csv/insights.ts` picks columns without any user input:

- The **numeric column with the largest total magnitude** becomes the
  primary metric (so "revenue" wins over "quantity").
- The **categorical column with the best top-8 coverage** becomes the
  breakdown axis — this avoids picking either an overly blunt 2-value
  split or a high-cardinality column that dumps most rows into "Other".
- If a date column exists, it's plotted as a time series, bucketed by
  month once there are more than 60 distinct dates.

## License

MIT
