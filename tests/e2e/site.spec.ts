import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { CLIENTE_PADRAO } from "@/clientes";
import { carregarCliente } from "@/lib/site";

// O Google Maps não é carregado nos testes: só conferimos que o iframe é criado.
test.beforeEach(async ({ page }) => {
  await page.route(/google\.com/, (rota) => rota.abort());
});

const largura = (page: Page) => page.viewportSize()?.width ?? 1000;
const ehCelular = (page: Page) => largura(page) < 760;
// Até 900 px (celular e tablet em pé) o cabeçalho mostra o botão de menu no lugar dos links.
const temMenuCelular = (page: Page) => largura(page) <= 900;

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
  const externos = await page
    .locator('a[href^="http"]')
    .evaluateAll((as) => as.map((a) => ({ alvo: (a as HTMLAnchorElement).target, rel: (a as HTMLAnchorElement).rel })));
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
  test.skip(!temMenuCelular(page), "só com o menu de celular");
  await page.goto("/");
  const botao = page.getByRole("button", { name: "Abrir menu" });
  await expect(page.locator(".nav")).toBeHidden();
  await botao.click();
  const lista = page.locator("#menu-celular-lista");
  await expect(lista).toBeVisible();
  await expect(page.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(lista).toBeHidden();
  // Esc devolve o foco ao botão do menu
  await expect(botao).toBeFocused();
  // Tocar na página escurecida, fora do menu, também fecha
  await botao.click();
  await expect(page.locator(".menu-fundo")).toBeVisible();
  const caixa = await lista.boundingBox();
  await page.mouse.click(20, (caixa?.y ?? 0) + (caixa?.height ?? 0) + 40);
  await expect(lista).toBeHidden();
  await expect(page.locator(".menu-fundo")).toHaveCount(0);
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

test("todo link de WhatsApp é contado, com a origem do clique", async ({ page }) => {
  await page.goto("/");
  const links = page.locator('a[href*="wa.me"]');
  const dados = await links.evaluateAll((as) =>
    as.map((a) => ({ evento: a.getAttribute("data-umami-event"), origem: a.getAttribute("data-umami-event-origem") })),
  );
  expect(dados.length).toBeGreaterThan(5);
  for (const d of dados) {
    expect(d.evento).toBe("Agendar pelo WhatsApp");
    expect(d.origem).toMatch(/^(cabecalho|menu|topo|servico|promocao|localizacao|rodape|flutuante)$/);
  }
  const servico = page.locator(".servico").first();
  const nome = (await servico.locator("h3").innerText()).split("\n")[0].trim();
  await expect(servico.locator("a")).toHaveAttribute("data-umami-event-servico", nome);
});

test("sem umamiId, nenhum script de estatística é carregado", async ({ page }) => {
  const pedidos: string[] = [];
  page.on("request", (r) => pedidos.push(r.url()));
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const temId = await page.locator("script[data-website-id]").count();
  test.skip(temId > 0, "este cliente tem Umami configurado");
  expect(pedidos.filter((u) => u.includes("umami"))).toEqual([]);
});

test("faixa de promoção: aparece, leva ao WhatsApp e fecha", async ({ page }) => {
  await page.goto("/");
  const faixa = page.getByRole("complementary", { name: "Promoção" });
  await page.waitForLoadState("networkidle");
  test.skip((await faixa.count()) === 0, "este cliente não tem promoção ativa");
  await expect(faixa).toBeVisible();
  await expect(faixa.getByRole("link", { name: "Quero" })).toHaveAttribute("data-umami-event-origem", "promocao");
  await faixa.getByRole("button", { name: "Fechar promoção" }).click();
  await expect(faixa).toBeHidden();
  // Continua fechada ao recarregar, na mesma visita
  await page.reload();
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("complementary", { name: "Promoção" })).toHaveCount(0);
});

test("foto de capa otimizada e com o texto legível por cima", async ({ page }) => {
  await page.goto("/");
  const capa = page.locator(".hero-foto");
  test.skip((await capa.count()) === 0, "este cliente não tem foto de capa");
  await expect.poll(() => capa.evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  // Passa pelo otimizador do Next e não é carregada com atraso (é a primeira coisa da tela)
  expect(await capa.evaluate((i) => (i as HTMLImageElement).currentSrc)).toContain("/_next/image");
  await expect(capa).not.toHaveAttribute("loading", "lazy");
  const corTitulo = await page.locator("h1").evaluate((h) => getComputedStyle(h).color);
  expect(corTitulo).toBe("rgb(255, 255, 255)");
});

test("fotos otimizadas são entregues em formato leve", async ({ page, request }) => {
  await page.goto("/");
  const capa = page.locator(".hero-foto");
  test.skip((await capa.count()) === 0, "este cliente não tem foto JPG/PNG para otimizar");
  const src = await capa.evaluate((i) => (i as HTMLImageElement).currentSrc);
  const resposta = await request.get(src, { headers: { accept: "image/avif,image/webp,*/*" } });
  expect(resposta.ok()).toBe(true);
  expect(resposta.headers()["content-type"]).toMatch(/image\/(avif|webp)/);
});

test("a tela não pula enquanto carrega", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(500);
  // Soma dos deslocamentos de layout (CLS). O Google considera bom abaixo de 0,1.
  const cls = await page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        let total = 0;
        new PerformanceObserver((lista) => {
          for (const e of lista.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
            if (!e.hadRecentInput) total += e.value;
          }
        }).observe({ type: "layout-shift", buffered: true });
        setTimeout(() => resolve(total), 200);
      }),
  );
  expect(cls).toBeLessThan(0.02);
});

test("botões de toque têm pelo menos 44 px", async ({ page }) => {
  test.skip(!temMenuCelular(page), "área de toque só importa no celular e no tablet");
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const pequenos = await page.evaluate(() =>
    [
      ...document.querySelectorAll<HTMLElement>(
        'a[href*="wa.me"], .promocao a, .promocao button, .menu-botao, .footer-links a, .logo, .endereco a',
      ),
    ]
      .filter((e) => e.offsetParent !== null || getComputedStyle(e).position === "fixed")
      .map((e) => ({ texto: (e.textContent || e.getAttribute("aria-label") || "").trim(), caixa: e.getBoundingClientRect() }))
      .filter(({ caixa }) => caixa.height < 44 || caixa.width < 44)
      .map(({ texto, caixa }) => `${texto} (${Math.round(caixa.width)}x${Math.round(caixa.height)})`),
  );
  expect(pequenos).toEqual([]);
});

test("cabeçalho cabe em uma linha em qualquer largura", async ({ page }) => {
  test.skip(ehCelular(page) || temMenuCelular(page), "confere várias larguras a partir do computador");
  for (const w of [768, 900, 901, 1024, 1280]) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.goto("/");
    // Conta em quantas linhas o texto de cada item quebrou (o cabeçalho tem altura mínima, então medir a altura não basta).
    const quebrados = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>(".logo, .nav a")]
        .filter((e) => e.offsetParent !== null)
        .filter((e) => {
          const r = document.createRange();
          r.selectNodeContents(e);
          return new Set([...r.getClientRects()].map((q) => Math.round(q.top))).size > 1;
        })
        .map((e) => e.textContent),
    );
    expect(quebrados, `itens em mais de uma linha em ${w}px`).toEqual([]);
    const rolagem = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(rolagem, `rolagem lateral em ${w}px`).toBe(false);
  }
});

for (const [pagina, endereco] of [
  ["página inicial", "/"],
  ["página não encontrada", "/pagina-que-nao-existe"],
] as const) {
  test(`sem problemas de acessibilidade detectáveis (axe): ${pagina}`, async ({ page }) => {
    await page.goto(endereco);
    await page.waitForLoadState("networkidle");
    const resultado = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    const problemas = resultado.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
    expect(problemas).toEqual([]);
  });
}

const cliente = carregarCliente(process.env.CLIENTE ?? CLIENTE_PADRAO);

test("feriado: o selo e a tabela mostram o dia fechado, com o motivo", async ({ page }) => {
  const feriado = cliente.excecoes?.find((e) => e.horario.length === 0);
  test.skip(!feriado, "este cliente não tem feriado cadastrado");
  if (!feriado) return;
  await page.clock.setFixedTime(new Date(`${feriado.data}T12:00:00-03:00`));
  await page.goto("/");
  const motivo = feriado.motivo ?? "";
  await expect(page.locator(".status")).toHaveText(new RegExp(`^Fechado${motivo ? ` · ${motivo}` : ""}`));
  await expect(page.locator(".horario-hoje td")).toHaveText(`Fechado${motivo ? ` (${motivo})` : ""}`);
  await expect(page.locator(".horarios-especiais")).toContainText(motivo);
});

test("página não encontrada: em português, no visual da barbearia, com saída", async ({ page }) => {
  const resposta = await page.goto("/pagina-que-nao-existe");
  expect(resposta?.status()).toBe(404);
  await expect(page).toHaveTitle(`Página não encontrada | ${cliente.nome}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página não encontrada");
  await expect(page.getByRole("link", { name: "Ir para o início" })).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "Agendar pelo WhatsApp" })).toHaveAttribute(
    "data-umami-event-origem",
    "pagina-nao-encontrada",
  );
  // As cores do cliente valem também aqui
  const fundo = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--cor-fundo").trim());
  expect(fundo).toBe(cliente.cores.fundo);
});

test("ícone do iPhone: PNG de 180 x 180", async ({ page, request }) => {
  await page.goto("/");
  const href = await page.locator('link[rel="apple-touch-icon"]').getAttribute("href");
  expect(href).toBeTruthy();
  const resposta = await request.get(href ?? "");
  expect(resposta.headers()["content-type"]).toBe("image/png");
  const png = await resposta.body();
  // Largura e altura ficam nos bytes 16 a 23 do cabeçalho do PNG
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([180, 180]);
});

test("cabeçalhos de segurança, sem anunciar a tecnologia", async ({ request }) => {
  const cabecalhos = (await request.get("/")).headers();
  expect(cabecalhos["x-frame-options"]).toBe("DENY");
  expect(cabecalhos["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(cabecalhos["x-content-type-options"]).toBe("nosniff");
  expect(cabecalhos["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(cabecalhos["strict-transport-security"]).toContain("max-age=");
  expect(cabecalhos["x-powered-by"]).toBeUndefined();
});
