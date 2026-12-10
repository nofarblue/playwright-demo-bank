import { test, expect } from "@playwright/test";
import { HarnessAITestSDK } from "@harness/ai-test-sdk";

// pre-requisites for the AI-assertion test below
// npx playwright install
// export HARNESS_AI_API_KEY='<your-api-key>'
// export HARNESS_AI_API_ENDPOINT='<your-harness-ai-endpoint>'
const ai = new HarnessAITestSDK();

test.describe("DemoBank login", () => {
  test("rejects invalid credentials", async ({ page }) => {
    await page.goto("/index.html");
    await page.fill("#username", "jsmith@demo.io");
    await page.fill("#password", "wrong-password");
    await page.click("#submit");

    await expect(page.getByTestId("login-error")).toHaveText(
      "Invalid username or password."
    );
    await expect(page).toHaveURL(/index\.html$/);
  });

  test("logs in with valid credentials", async ({ page }) => {
    await page.goto("/index.html");
    await page.fill("#username", "jsmith@demo.io");
    await page.fill("#password", "Demo123!");
    await page.click("#submit");

    await expect(page).toHaveURL(/dashboard\.html$/);
    await expect(page.getByTestId("balance-widget")).toBeVisible();
  });

  // /assert can take 30-90s (an LLM call server-side). Give it room before
  // we even ask whether the gateway is the bottleneck.
  test("AI: confirms the user is logged in successfully", async ({ page }) => {
    test.setTimeout(180_000);

    await page.goto("/index.html");
    await page.fill("#username", "jsmith@demo.io");
    await page.fill("#password", "Demo123!");
    await page.click("#submit");

    await ai.answerForPage("Is the user logged in successfully?", page, {
      stepName: "Verify user is logged in",
      expectedAnswer: true,
      minConfidence: 7,
    });
  });
});
