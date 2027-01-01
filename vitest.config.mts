import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./", import.meta.url)) } },
  test: {
    include: ["tests/unit/**/*.test.ts"],
    coverage: {
      // A lógica que os testes unitários cobrem; os componentes são testados no navegador.
      include: ["lib/**/*.ts", "scripts/**/*.mjs"],
      reporter: ["text", "text-summary", "json-summary"],
      // Mínimos: se uma mudança deixar código importante sem teste, o CI avisa.
      thresholds: { lines: 90, branches: 85, functions: 90 },
    },
  },
});
