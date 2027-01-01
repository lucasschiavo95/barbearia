import { defineConfig, devices } from "@playwright/test";

// Os testes rodam contra o site já compilado: rode "npm run build" antes.
const porta = Number(process.env.PORTA_TESTE ?? 3200);

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  // Imagens de referência dos testes de aparência, uma pasta por aparelho.
  snapshotPathTemplate: "{testDir}/aparencia/{projectName}/{arg}{ext}",
  expect: { toHaveScreenshot: { animations: "disabled", caret: "hide" } },
  use: {
    baseURL: `http://localhost:${porta}`,
    trace: "off",
  },
  projects: [
    { name: "computador", use: { ...devices["Desktop Chrome"] } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
    { name: "tablet", use: { ...devices["Desktop Chrome"], viewport: { width: 768, height: 1024 }, hasTouch: true } },
    // Safari do iPhone: roda no CI, ou aqui com WEBKIT=1 depois de "npx playwright install webkit".
    ...(process.env.CI || process.env.WEBKIT ? [{ name: "iphone", use: { ...devices["iPhone 13"] } }] : []),
  ],
  webServer: {
    command: `npx next start -p ${porta}`,
    port: porta,
    reuseExistingServer: !process.env.CI,
  },
});
