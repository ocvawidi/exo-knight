import { expect, test } from "@playwright/test";
import path from "node:path";

test("creates, edits, checkpoints, and lists a local session", async ({ page }) => {
  await page.goto("/sessions");
  await expect(page.getByRole("heading", { name: /your sessions/i })).toBeVisible();
  await page.getByRole("button", { name: /new session/i }).click();
  await page.getByLabel("SESSION TITLE").fill("P3 smoke session");
  await page.getByRole("button", { name: /create session/i }).click();
  await expect(page.getByRole("heading", { name: "P3 smoke session" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "P3 smoke session" })).toBeVisible();
  await page.getByLabel("CURRENT SCENE").fill("Owner supplied scene context");
  await expect(page.locator(".save-indicator")).toContainText("SAVED", { timeout: 3000 });
  await page.getByLabel("Checkpoint label").fill("First marker");
  await page.getByRole("button", { name: "CREATE" }).click();
  await expect(page.getByText("First marker")).toBeVisible();
  await page.getByRole("link", { name: /all sessions/i }).click();
  await expect(page.getByText("P3 smoke session")).toBeVisible();
});

test("shows a not-found state for an unknown session", async ({ page }) => {
  await page.goto("/sessions/does-not-exist");
  await expect(page.locator(".session-state[role=alert]")).toContainText("Sesi tidak tersedia");
});

test("requires confirmation and removes a session", async ({ page }) => {
  await page.goto("/sessions/new");
  await page.getByLabel("SESSION TITLE").fill("Delete me");
  await page.getByRole("button", { name: /create session/i }).click();
  await expect(page.getByRole("heading", { name: "Delete me" })).toBeVisible();
  page.once("dialog", dialog => { expect(dialog.type()).toBe("confirm"); void dialog.dismiss(); });
  await page.getByRole("button", { name: /delete session/i }).click();
  await expect(page.getByRole("heading", { name: "Delete me" })).toBeVisible();
  page.once("dialog", dialog => void dialog.accept());
  await page.getByRole("button", { name: /delete session/i }).click();
  await expect(page).toHaveURL(/\/sessions$/);
  await expect(page.getByText("Delete me")).not.toBeVisible();
});

test("shows local backup controls and tracks browser offline state", async ({ page, context }) => {
  await page.goto("/sessions");
  await expect(page.getByRole("heading", { name: /backup vault/i })).toBeVisible();
  await expect(page.locator(".connectivity")).toHaveText(/ONLINE/);
  await context.setOffline(true);
  await expect(page.locator(".connectivity")).toHaveText(/OFFLINE/);
  await context.setOffline(false);
  await expect(page.locator(".connectivity")).toHaveText(/ONLINE/);
});

test("exports a local JSON backup without server navigation", async ({ page }) => {
  await page.goto("/sessions");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: /export backup/i }).click();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(/^exo-knight-backup-\d{4}-\d{2}-\d{2}\.json$/);
  await expect(page.locator(".backup-success")).toContainText(/backup diekspor/i);
});

test("imports an exported backup after preview and confirmation", async ({ browser }) => {
  const sourceContext = await browser.newContext();
  const source = await sourceContext.newPage();
  await source.goto("/sessions");
  await source.getByRole("button", { name: /new session/i }).click();
  await source.getByLabel("SESSION TITLE").fill("Backup round trip");
  await source.getByRole("button", { name: /create session/i }).click();
  await source.getByRole("link", { name: /all sessions/i }).click();
  const downloadWait = source.waitForEvent("download");
  await source.getByRole("button", { name: /export backup/i }).click();
  const backupPath = path.join(process.cwd(), "test-results", "backup-roundtrip.json");
  await (await downloadWait).saveAs(backupPath);
  await sourceContext.close();

  const targetContext = await browser.newContext();
  const target = await targetContext.newPage();
  await target.goto("/sessions");
  await target.locator('input[type="file"]').setInputFiles(backupPath!);
  await expect(target.locator(".backup-preview")).toContainText("1 sesi");
  await expect(target.locator(".backup-preview")).toContainText(/database belum berubah/i);
  target.once("dialog", dialog => { expect(dialog.type()).toBe("confirm"); void dialog.accept(); });
  await target.getByRole("button", { name: /confirm import/i }).click();
  await expect(target.locator(".backup-success")).toContainText(/berhasil diimpor/i);
  await expect(target.getByText("Backup round trip")).toBeVisible();
  await targetContext.close();
});
