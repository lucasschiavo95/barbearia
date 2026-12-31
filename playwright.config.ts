import { defineConfig, devices } from "@playwright/test";

// Os testes rodam contra o site já compilado: rode "npm run build" antes.
const porta = Number(process.env.PORTA_TESTE ?? 3200);

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${porta}`,
    trace: "off",
  },
  projects: [
    { name: "computador", use: { ...devices["Desktop Chrome"] } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npx next start -p ${porta}`,
    port: porta,
    reuseExistingServer: !process.env.CI,
  },
});
