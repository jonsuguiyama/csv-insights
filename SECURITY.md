# Security

This document records the security review performed on this project: what was checked, what was found, and what was changed as a result.

## Application-level review

| Area | Finding | Status |
| --- | --- | --- |
| Route protection | `/dashboard` was protected only by `proxy.ts` (middleware). The page component never verified the session server-side, so it would have rendered dashboard content for any request that bypassed middleware. This is the same pattern behind [CVE-2025-29927](https://nextjs.org/blog/cve-2025-29927), a real Next.js middleware-bypass vulnerability (a crafted header could skip middleware entirely). | **Fixed.** `app/dashboard/page.tsx` now calls `auth()` and explicitly `redirect("/login")` when there's no session, as defense-in-depth in addition to the middleware check. |
| Auth host trust | Auth.js needs to trust the request's `Host` header to build correct OAuth callback URLs. This is auto-detected on Vercel but not on other hosts (Render, Docker), which would throw an `UntrustedHost` error in production. | **Fixed.** Added `trustHost: true` in `lib/auth.ts` so callback URLs resolve correctly regardless of where it's deployed. |
| Secrets in source | Checked `.gitignore`, full git history, and `.env.example` for leaked credentials. | **Clean.** `.env*` is gitignored except `.env.example`, which contains no real values. No secret ever touched git history. |
| XSS sinks | Searched for `dangerouslySetInnerHTML`, `eval`, `new Function`. | **Clean.** None used anywhere in the codebase. |
| CSV upload path | CSV parsing (`lib/csv/parse.ts`, `papaparse`) happens **entirely client-side** — the file never leaves the browser or reaches a server. File type is restricted to `.csv` and capped at 5MB before parsing. | **No server-side attack surface** — there's no file upload endpoint, no server-side parsing, so no injection/path traversal/resource-exhaustion vector on the backend. |
| Sample dataset loading | `getSampleDatasetUrl()` builds a static path from a hardcoded, internal array (`SAMPLE_DATASETS`) — never from user input. | **Clean.** No path traversal possible. |
| Open redirects | `signIn()` / `signOut()` server actions (`lib/actions/auth.ts`) use hardcoded `redirectTo` literals (`/dashboard`, `/`), never user-supplied values. | **Clean.** |
| HTTP security headers | The app shipped with zero security headers. | **Fixed.** Added `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy` via `next.config.ts`. The CSP restricts scripts/styles/connections to same-origin and allows images only from `self` plus the GitHub/Google avatar CDNs actually used by the OAuth profile pictures. |

### A note on `script-src 'unsafe-inline'`

The CSP's `script-src` includes `'unsafe-inline'`. This was not the first version shipped — a stricter `script-src 'self'` (no inline scripts at all) broke the app in production: `next-themes` injects a small inline `<script>` into `<head>` to set the theme class before hydration (avoiding a flash of the wrong theme), and blocking it caused a hydration mismatch that cascaded into every other client component on the page failing silently (the theme toggle, the carousel's controls, and the OAuth sign-in buttons all stopped responding).

The strict alternative is a per-request nonce (see [Next.js's CSP guide](https://nextjs.org/docs/app/guides/content-security-policy)), but that requires moving CSP generation into `proxy.ts` and forces **every page into dynamic rendering** — no more static generation, no CDN caching, for the entire app. That's a real cost to pay to avoid inline scripts in an app that has no `dangerouslySetInnerHTML`, no `eval`, and renders all user content (CSV values) through React's default auto-escaping — i.e. an app with essentially no inline-script injection surface to begin with. Next.js's own docs list `'unsafe-inline'` as the recommended default for exactly this case ("Without Nonces"). Given that trade-off, `'unsafe-inline'` was kept for `script-src`.

## Dependency audit (`npm audit`)

Before | After
--- | ---
6 vulnerabilities (3 moderate, 3 high) | 3 moderate (dev-only, non-exploitable — see below)

- **`postcss` (high, 2 CVEs)** — bundled internally by Next.js at a version with a known XSS-in-CSS-stringify and arbitrary-file-read bug. Not reachable in this app (PostCSS only ever processes our own static Tailwind source at build time — no user input ever reaches it), but pinned to a patched version (`^8.5.22`) via `overrides` anyway for a clean audit.
- **`sharp` (high)** — bundled internally by Next.js for its image optimizer. Not reachable in this app: it never uses `next/image` (OAuth avatars render as plain `<img>`, the OG image route uses `next/og`'s Satori-based renderer, not `sharp`). Pinned to a patched version (`^0.35.3`) via `overrides` anyway.
- **`shadcn` CLI → `@modelcontextprotocol/sdk` → `@hono/node-server` (moderate, path traversal)** — this only affects the `shadcn` CLI tool itself (used locally via `npx shadcn add <component>` during development). It is a `devDependency`, never included in the production build or deployed server, so it has no runtime exposure. No fix is available without downgrading the CLI to a version lacking features this project depends on (the Mira style preset, Hugeicons integration). Accepted as a known, non-exploitable dev-tooling finding.

Also moved `shadcn` itself from `dependencies` to `devDependencies` — it's a CLI-only build tool and had no reason to be installed in production.

## Verifying `npm audit` yourself

```bash
npm audit                 # full audit, including dev-only findings
npm audit --omit=dev      # what actually ships to production
```

## Reporting

This is a personal portfolio project without a formal disclosure program. If you spot something, open a GitHub issue.
