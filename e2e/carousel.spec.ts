import { test, expect } from "@playwright/test";

test.describe("Feature carousel", () => {
  test("no Content-Security-Policy violations are reported on load", async ({
    page,
  }) => {
    const cspViolations: string[] = [];
    page.on("console", (msg) => {
      if (
        msg.type() === "error" &&
        /content security policy/i.test(msg.text())
      ) {
        cspViolations.push(msg.text());
      }
    });

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    expect(cspViolations).toEqual([]);
  });

  test("the next arrow advances to the next slide", async ({ page }) => {
    await page.goto("/");

    const dots = page.locator('button[aria-label^="Go to slide"]');
    const secondDotSpan = dots.nth(1).locator("span");

    await page.locator('[data-slot="carousel-next"]').click();
    await expect(secondDotSpan).toHaveClass(/bg-foreground/);
  });

  test("clicking a dot jumps directly to that slide", async ({ page }) => {
    await page.goto("/");

    const dots = page.locator('button[aria-label^="Go to slide"]');
    await dots.nth(2).click();
    await expect(dots.nth(2).locator("span")).toHaveClass(/bg-foreground/);
  });
});
