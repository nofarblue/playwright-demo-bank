import { test, expect, Page } from "@playwright/test";
import { HarnessAITestSDK } from "@harness/ai-test-sdk";

const ai = new HarnessAITestSDK();

async function login(page: Page) {
  await page.goto("/index.html");
  await page.fill("#username", "jsmith@demo.io");
  await page.fill("#password", "Demo123!");
  await page.click("#submit");
  await page.waitForURL(/dashboard\.html$/);
}

test.describe("DemoBank dashboard", () => {
  test("shows balance and recent transactions", async ({ page }) => {
    await login(page);

    await expect(page.getByTestId("balance-amount")).toHaveText("$12,480.55");

    const rows = page.getByTestId("transactions-table").locator("tr");
    await expect(rows).toHaveCount(3);
    await expect(rows.first()).toContainText("Grocery Mart");
  });

  // AI assertion: showcases verifying a visual widget (bar chart + count)
  // without hard-coding brittle selectors for every bar.
  test("AI: threat activity widget shows meaningful security data", async ({ page }) => {
    test.setTimeout(180_000);

    await login(page);

    await ai.answerForPage(
      'Is there a "Threat activity" widget showing a bar chart and a count of blocked attempts greater than zero?',
      page,
      { stepName: "Verify threat activity widget", expectedAnswer: true, minConfidence: 7 }
    );
  });
});
