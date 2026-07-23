import { test, expect } from "@playwright/test";

test.describe("Auth", () => {
  test("login page renders both OAuth options", async ({ page }) => {
    await page.goto("/login");

    await expect(
      page.getByRole("button", { name: /continue with github/i })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /continue with google/i })
    ).toBeVisible();
  });

  test("an unauthenticated visitor is redirected away from /dashboard", async ({
    page,
  }) => {
    // Regression test for the defense-in-depth fix: the dashboard page
    // itself must redirect even if proxy.ts middleware were ever bypassed,
    // not just rely on the middleware layer alone.
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login$/);
  });

  test("clicking Continue with GitHub redirects to GitHub's OAuth authorize page", async ({
    page,
  }) => {
    // Confirms the full chain (server action -> Auth.js -> provider) fires
    // without needing to complete a real GitHub login. Regression test for
    // the CSP hydration bug that once made this button a no-op. Requires
    // real GitHub OAuth credentials in the environment (see .env.example) -
    // skipped otherwise, e.g. on a fresh clone with no OAuth app set up yet.
    test.skip(
      !process.env.AUTH_GITHUB_ID,
      "AUTH_GITHUB_ID not set - see .env.example"
    );
    await page.goto("/login");
    await Promise.all([
      page.waitForURL(/github\.com/, { timeout: 10_000 }),
      page.getByRole("button", { name: /continue with github/i }).click(),
    ]);
    expect(page.url()).toContain("github.com");
  });
});
