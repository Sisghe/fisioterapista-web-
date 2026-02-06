import { test, expect } from "@playwright/test";

test("appointment request happy path", async ({ page }) => {
  await page.goto("/richiesta-appuntamento");

  await page.getByLabel("Nome e cognome").fill("Mario Rossi");
  await page.getByLabel("Email").fill("mario.rossi@example.com");
  await page.getByLabel("Messaggio").fill(
    "Vorrei un appuntamento per un dolore alla spalla da almeno due settimane."
  );
  await page.getByLabel(
    "Ho letto l'informativa privacy e acconsento al trattamento dei dati."
  ).check();

  await page.getByRole("button", { name: "Invia richiesta" }).click();
  await expect(page).toHaveURL(/\/grazie/);
});
