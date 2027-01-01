import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, type Page, test } from "@playwright/test";

// Testes de aparência: comparam prints com imagens de referência, para pegar mudanças
// visuais que ninguém pediu (um texto quebrando, um botão sumindo, uma cor errada).
// As referências ficam em tests/e2e/aparencia/ e são geradas na máquina do GitHub, a
// mesma que compara: a fonte sai um pouco diferente em cada computador, a ponto de um
// texto quebrar de linha. Por isso rodam só no CI (ou aqui com APARENCIA=1, sabendo que
// pode haver diferença). Para gerar de novo: Actions > "Atualizar aparência" > Run workflow.
const cliente = process.env.CLIENTE ?? "pedra-e-mar";

test.skip(!process.env.CI && !process.env.APARENCIA, "aparência roda no CI (ou com APARENCIA=1)");

test.beforeEach(async ({ page }) => {
  await page.route(/google\.com/, (rota) => rota.abort());
  // Terça, 15:00: selo "Aberto agora" e faixa de promoção sempre iguais
  await page.clock.setFixedTime(new Date("2026-12-29T15:00:00-03:00"));
});

async function abrir(page: Page) {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.locator(".status-aberto, .status-fechado, .status-alerta").waitFor();
  await page.evaluate(() => document.fonts.ready);
}

function semReferencia(nome: string) {
  const arquivo = join(__dirname, "aparencia", test.info().project.name, nome);
  return !existsSync(arquivo) && !process.env.ATUALIZANDO_APARENCIA;
}

for (const [parte, tirar] of [
  ["topo", (page: Page) => page],
  ["servicos", (page: Page) => page.locator("#servicos")],
  ["horarios", (page: Page) => page.locator("#localizacao")],
] as const) {
  test(`aparência: ${parte}`, async ({ page }) => {
    const nome = `${cliente}-${parte}.png`;
    test.skip(semReferencia(nome), `sem imagem de referência para ${nome}`);
    await abrir(page);
    await expect(tirar(page)).toHaveScreenshot(nome, { maxDiffPixelRatio: 0.01 });
  });
}
