import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:3180";

export default defineConfig({
  testDir: "tests",
  forbidOnly: !!process.env.CI,
  workers: process.env.CI ? 2 : undefined,
  use: { baseURL, reducedMotion: "reduce", trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["iPhone 13"] } },
  ],
  webServer: {
    command: "npm start -- --hostname 127.0.0.1 --port 3180",
    url: baseURL,
  },
});
