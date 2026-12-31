import { expect, test, type Page } from "@playwright/test";

// O Google Maps não é carregado nos testes: só conferimos que o iframe é criado.
test.beforeEach(async ({ page }) => {
  await page.route(/google\.com/, (rota) => rota.abort());
});

const ehCelular = (page: Page) => (page.viewportSize()?.width ?? 1000) < 760;

test("carrega sem erros de JavaScript", async ({ page }) => {
  const erros: string[] = [];
  page.on("pageerror", (e) => erros.push(e.message));
  page.on("console", (m) => m.type() === "error" && !/Failed to load resource/.test(m.text()) && erros.push(m.text()));
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator(".status")).toHaveClass(/status-(aberto|fechado|alerta)/);
  expect(erros).toEqual([]);
});

test("sem rolagem lateral", async ({ page }) => {
  await page.goto("/");
  const { largura, tela } = await page.evaluate(() => ({
    largura: document.documentElement.scrollWidth,
    tela: document.documentElement.clientWidth,
  }));
  expect(largura).toBeLessThanOrEqual(tela);
});

test("links de WhatsApp têm número e mensagem; o de cada serviço cita o serviço", async ({ page }) => {
  await page.goto("/");
  const links = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
  expect(links.length).toBeGreaterThan(5);
  for (const l of links) {
    const url = new URL(l);
    expect(url.pathname).toMatch(/^\/\d{12,13}$/);
    expect(url.searchParams.get("text")).toBeTruthy();
  }
  const primeiroServico = page.locator(".servico").first();
  const nome = (await primeiroServico.locator("h3").innerText()).split("\n")[0].trim();
  const href = await primeiroServico.locator("a").getAttribute("href");
  expect(new URL(href!).searchParams.get("text")).toContain(nome);
});

test("links externos abrem em nova aba com noopener", async ({ page }) => {
  await page.goto("/");
  const externos = await page.locator('a[href^="http"]').evaluateAll((as) =>
    as.map((a) => ({ alvo: (a as HTMLAnchorElement).target, rel: (a as HTMLAnchorElement).rel })),
  );
  for (const e of externos) {
    expect(e.alvo).toBe("_blank");
    expect(e.rel).toContain("noopener");
  }
});

test("menu leva a seções que existem", async ({ page }) => {
  await page.goto("/");
  const hrefs = await page.locator('a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
  for (const h of new Set(hrefs)) {
    await expect(page.locator(h), h).toHaveCount(1);
  }
});

test("selo de horário segue o relógio, no fuso da barbearia", async ({ browser }) => {
  // Visitante em Lisboa às 10:00 de terça = 07:00 no Rio, antes de qualquer cliente abrir
  const contexto = await browser.newContext({ timezoneId: "Europe/Lisbon" });
  const page = await contexto.newPage();
  await page.clock.setFixedTime(new Date("2026-12-29T07:00:00-03:00"));
  await page.goto("/");
  await expect(page.locator(".status")).toHaveText(/Abre hoje às/);
  await contexto.close();
});

test("tabela destaca o dia de hoje", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-31T15:00:00-03:00")); // quinta-feira
  await page.goto("/");
  const hoje = page.locator(".horario-hoje");
  await expect(hoje).toHaveCount(1);
  await expect(hoje).toContainText("Quinta");
  await expect(hoje).toHaveAttribute("aria-current", "date");
});

test("mapa só carrega depois do clique", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("iframe.mapa")).toHaveCount(0);
  await page.getByRole("button", { name: "Mostrar mapa" }).click();
  await expect(page.locator("iframe.mapa")).toHaveAttribute("src", /google\.com\/maps.*output=embed/);
});

test("galeria amplia a foto, navega e fecha", async ({ page }) => {
  await page.goto("/");
  const fotos = page.locator(".galeria-item");
  const total = await fotos.count();
  await fotos.first().click();
  const dialogo = page.locator("dialog.foto-ampliada");
  await expect(dialogo).toBeVisible();
  await expect(dialogo).toContainText(`1 de ${total}`);
  await page.getByRole("button", { name: "Próxima foto" }).click();
  await expect(dialogo).toContainText(`2 de ${total}`);
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(dialogo).toContainText(`${total} de ${total}`);
  await page.keyboard.press("Escape");
  await expect(dialogo).toBeHidden();
});

test("perguntas frequentes abrem e fecham", async ({ page }) => {
  await page.goto("/");
  const pergunta = page.locator(".pergunta").first();
  await expect(pergunta.locator("p")).toBeHidden();
  await pergunta.locator("summary").click();
  await expect(pergunta.locator("p")).toBeVisible();
});

test("menu do celular abre, navega e fecha", async ({ page }) => {
  test.skip(!ehCelular(page), "só no celular");
  await page.goto("/");
  const botao = page.getByRole("button", { name: "Abrir menu" });
  await expect(page.locator(".nav")).toBeHidden();
  await botao.click();
  const lista = page.locator("#menu-celular-lista");
  await expect(lista).toBeVisible();
  await expect(page.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(lista).toBeHidden();
  await botao.click();
  await lista.getByRole("link", { name: "Serviços" }).click();
  await expect(lista).toBeHidden();
  await expect(page).toHaveURL(/#servicos$/);
});

test("primeiro Tab mostra o atalho para pular ao conteúdo", async ({ page }) => {
  test.skip(ehCelular(page), "teclado só no computador");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
});

test("dados para o Google: barbearia e perguntas frequentes", async ({ page }) => {
  await page.goto("/");
  const json = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  const tipos = json.map((d: { "@type": string }) => d["@type"]);
  expect(tipos).toContain("BarberShop");
  const barbearia = json.find((d: { "@type": string }) => d["@type"] === "BarberShop");
  expect(barbearia.openingHoursSpecification.length).toBeGreaterThan(0);
  expect(barbearia.address.addressCountry).toBe("BR");
});

test("título, descrição, ícone e imagem de prévia", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/\|/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{30,}/);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  const icone = await page.locator('link[rel="icon"]').first().getAttribute("href");
  expect((await request.get(icone!)).ok()).toBe(true);

  const previa = await request.get("/opengraph-image");
  expect(previa.ok()).toBe(true);
  expect(previa.headers()["content-type"]).toBe("image/png");
  expect((await request.get("/robots.txt")).ok()).toBe(true);
});

test("todas as imagens carregam e têm descrição", async ({ page }) => {
  await page.goto("/");
  await page.locator(".galeria").scrollIntoViewIfNeeded();
  const imagens = page.locator("img");
  for (const img of await imagens.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect(img).toHaveAttribute("alt", /.+/);
    await expect.poll(() => img.evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
});
