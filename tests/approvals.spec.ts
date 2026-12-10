import { test, expect, Page } from "@playwright/test";

async function login(page: Page) {
  await page.goto("/index.html");
  await page.fill("#username", "jsmith@demo.io");
  await page.fill("#password", "Demo123!");
  await page.click("#submit");
  await page.waitForURL(/dashboard\.html$/);
}

test.describe("DemoBank pending approvals", () => {
  test("adds a new approval request", async ({ page }) => {
    await login(page);

    const items = page.getByTestId("approval-item");
    await expect(items).toHaveCount(2);

    await page.fill(".new-approval", "Approve new payee: Acme Corp");
    await page.click("#add-approval");

    await expect(items).toHaveCount(3);
    await expect(items.last()).toContainText("Approve new payee: Acme Corp");
  });

  test("marks an approval as completed", async ({ page }) => {
    await login(page);

    const firstItem = page.getByTestId("approval-item").first();
    await firstItem.locator(".toggle").check();

    await expect(firstItem).toHaveClass(/completed/);
  });
});
