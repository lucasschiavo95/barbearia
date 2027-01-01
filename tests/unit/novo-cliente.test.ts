import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { clientes } from "@/clientes";
import { configuracaoNova, criarCliente, identificador, MODELO, registrar } from "../../scripts/novo-cliente.mjs";

const raizProjeto = join(__dirname, "..", "..");

describe("cadastro em clientes/", () => {
  it("todo arquivo em clientes/ está registrado, com o slug igual ao nome do arquivo", () => {
    // O CI descobre os clientes pelos nomes dos arquivos, então os dois precisam bater.
    const arquivos = readdirSync(join(raizProjeto, "clientes"))
      .filter((f) => f.endsWith(".ts") && f !== "index.ts")
      .map((f) => f.replace(/\.ts$/, ""))
      .sort();
    expect(clientes.map((c) => c.slug).sort()).toEqual(arquivos);
  });
});

describe("identificador", () => {
  it("vira camelCase", () => expect(identificador("barbearia-do-joao")).toBe("barbeariaDoJoao"));
  it("não começa com número", () => expect(identificador("2-irmaos")).toBe("cliente2Irmaos"));
});

describe("registrar", () => {
  const indice = readFileSync(join(raizProjeto, "clientes", "index.ts"), "utf8");

  it("põe o import em ordem alfabética e o cliente no fim da lista", () => {
    const novo = registrar(indice, "barbearia-do-joao");
    const imports = [...novo.matchAll(/^import \w+ from "(\.\/[^"]+)";$/gm)].map((m) => m[1]);
    expect(imports).toEqual([...imports].sort());
    expect(imports).toContain("./barbearia-do-joao");
    expect(novo).toMatch(/\[pedraEMar, navalhaDeOuro, barbeariaDoJoao\];/);
  });

  it("falha com mensagem clara se o index.ts mudou de formato", () => {
    expect(() => registrar("export const outros = [];", "x")).toThrow(/clientes\/index.ts/);
  });
});

describe("configuracaoNova", () => {
  it("falha com mensagem clara se o modelo mudou de formato", () => {
    expect(() => configuracaoNova("export default {}", "x", "X")).toThrow(/slug e nome no formato esperado/);
  });
});

describe("criarCliente", () => {
  let raiz: string;

  beforeEach(() => {
    raiz = mkdtempSync(join(tmpdir(), "novo-cliente-"));
    cpSync(join(raizProjeto, "clientes"), join(raiz, "clientes"), { recursive: true });
    cpSync(join(raizProjeto, "public", "clientes", MODELO), join(raiz, "public", "clientes", MODELO), { recursive: true });
  });
  afterEach(() => rmSync(raiz, { recursive: true, force: true }));

  it("copia a configuração e as fotos, troca slug, nome e caminhos, e registra", () => {
    criarCliente({ raiz, slug: "barbearia-do-joao", nome: "Barbearia do João" });
    const config = readFileSync(join(raiz, "clientes", "barbearia-do-joao.ts"), "utf8");
    expect(config).toContain('slug: "barbearia-do-joao",');
    expect(config).toContain('nome: "Barbearia do João",');
    expect(config).not.toContain(MODELO);
    expect(config).not.toContain("avisoPortfolio");
    expect(config, "sem linha em branco sobrando, que o Biome reprovaria").not.toMatch(/\n\n\}\);/);
    expect(existsSync(join(raiz, "public", "clientes", "barbearia-do-joao", "icon.svg"))).toBe(true);
    expect(readFileSync(join(raiz, "clientes", "index.ts"), "utf8")).toContain(
      'import barbeariaDoJoao from "./barbearia-do-joao";',
    );
  });

  it("nome com aspas não quebra o arquivo", () => {
    criarCliente({ raiz, slug: "ze", nome: 'Barbearia "do Zé"' });
    expect(readFileSync(join(raiz, "clientes", "ze.ts"), "utf8")).toContain('nome: "Barbearia \\"do Zé\\"",');
  });

  it("recusa slug inválido, nome vazio e cliente que já existe, sem criar nada", () => {
    expect(() => criarCliente({ raiz, slug: "Barbearia João", nome: "X" })).toThrow(/slug/);
    expect(() => criarCliente({ raiz, slug: "joao", nome: " " })).toThrow(/nome/);
    expect(() => criarCliente({ raiz, slug: MODELO, nome: "X" })).toThrow(/já existe/);
    expect(existsSync(join(raiz, "clientes", "joao.ts"))).toBe(false);
  });
});
