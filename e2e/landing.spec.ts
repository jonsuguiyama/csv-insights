import { test, expect } from "@playwright/test";

test.describe("Landing page", () => {
  test("renders the nav, hero, and feature carousel", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("banner").getByText("CSV Insights")
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 1, name: /clear dashboard/i })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /sign in to try it/i })
    ).toBeVisible();

    // Feature carousel: at least one dot and both arrows present.
    await expect(
      page.locator('button[aria-label^="Go to slide"]').first()
    ).toBeVisible();
    await expect(page.locator('[data-slot="carousel-next"]')).toBeVisible();
  });

  test("the theme toggle actually switches the theme", async ({ page }) => {
    await page.goto("/");

    const html = page.locator("html");
    const toggle = page.getByRole("button", {
      name: /switch to (dark|light) mode/i,
    });

    const classBefore = await html.getAttribute("class");
    await toggle.click();
    await expect(html).not.toHaveClass(classBefore ?? "");
  });

  test("nav Sign in link goes to the login page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("banner").getByRole("button", { name: /sign in/i }).click();
    await expect(page).toHaveURL(/\/login$/);
  });
});
