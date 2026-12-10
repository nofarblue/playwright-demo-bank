import { defineConfig } from "@playwright/test";

const PORT = 4000;

export default defineConfig({
  testDir: "tests",
  testMatch: ["*.spec.ts"],
  timeout: 5 * 60 * 1000,
  expect: { timeout: 10 * 1000 },
  workers: 1,
  webServer: {
    command: `node server.js`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
    env: { PORT: String(PORT) },
  },
  reporter: [
    ["list"],
    ["json", { outputFile: "artifacts/report.json" }],
    ["html", { outputFolder: "artifacts/html", open: "never" }],
    ["junit", { outputFile: "artifacts/results.xml" }],
  ],
  use: {
    headless: true,
    baseURL: `http://localhost:${PORT}`,
    actionTimeout: 10 * 1000,
    navigationTimeout: 15 * 1000,
    trace: "on",
    video: "on",
    screenshot: "on",
  },
});
