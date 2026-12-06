import { test, expect } from "@playwright/test";
import { loginAsAdmin } from "./auth-helper";

test.describe("Settings & Support Pages (Multi-Device & 3-Language)", () => {
  test("navigates to /settings, switches languages without error, and verifies /support WhatsApp demo", async ({
    page,
  }) => {
    await loginAsAdmin(page);

    // Navigate to Settings
    await page.goto("/settings");
    await expect(page).toHaveURL(/.*settings/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    // Switch language to Hindi and verify no Application Error
    await page.getByRole("button", { name: /Hindi/i }).click();
    await expect(page.getByText(/Application Error/i)).not.toBeVisible();

    // Switch language to Gujarati and verify no Application Error
    await page.getByRole("button", { name: /Gujarati/i }).click();
    await expect(page.getByText(/Application Error/i)).not.toBeVisible();

    // Switch back to English
    await page.getByRole("button", { name: /English \(US\)/i }).click();

    // Navigate to Support
    await page.goto("/support");
    await expect(page).toHaveURL(/.*support/);
    await expect(page.getByText("+91 98765 43210").first()).toBeVisible();
    await expect(
      page.getByText(/We will contact you shortly/i),
    ).toBeVisible();
  });
});
