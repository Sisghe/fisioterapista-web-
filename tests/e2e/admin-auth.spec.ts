import { test, expect } from "@playwright/test";

test("admin routes require authentication", async ({ page }) => {
  await page.goto("/admin/dashboard");
  await expect(page).toHaveURL(/\/admin\/login/);
});
