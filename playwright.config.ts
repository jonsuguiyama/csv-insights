import { defineConfig, devices } from "@playwright/test";

// Load .env.local into process.env so both the webServer child process and
// the test files themselves (e.g. the AUTH_GITHUB_ID skip-guard in
// e2e/auth.spec.ts) see the same values Next.js would load automatically
// via `next dev`/`next start`. No-op on a fresh clone with no .env.local.
try {
  process.loadEnvFile(".env.local");
} catch {
  // .env.local doesn't exist yet - fine, env-gated tests will just skip.
}

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: "html",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  ],
  webServer: {
    command: "npm run build && npm run start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
