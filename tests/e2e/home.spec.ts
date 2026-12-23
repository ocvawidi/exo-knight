import { expect, test } from "@playwright/test";

test("homepage supports character preparation", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Exo Knight — Personal Roleplay System");
  await expect(page.getByRole("heading", { name: /every legend/i })).toBeVisible();

  await page.getByRole("button", { name: /Eira/i }).click();
  await page.getByRole("button", { name: /prepare session/i }).click();
  await expect(page.getByRole("status")).toContainText("Ruang sesi Eira siap disiapkan");
});

test("mobile viewport has no horizontal overflow", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
});
