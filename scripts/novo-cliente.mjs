#!/usr/bin/env node
// Cria um cliente novo a partir do modelo (Navalha de Ouro):
//   npm run novo-cliente -- barbearia-do-joao "Barbearia do João"
// Copia a configuração e a pasta de fotos, troca slug, caminhos e nome,
// e registra o cliente em clientes/index.ts.

import { cpSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const MODELO = "navalha-de-ouro";
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** barbearia-do-joao → barbeariaDoJoao (nome da variável no import). */
export function identificador(slug) {
  const nome = slug.replace(/-([a-z0-9])/g, (_, letra) => letra.toUpperCase());
  return /^\d/.test(nome) ? `cliente${nome}` : nome;
}

/** Acrescenta o import em ordem alfabética (como o Biome exige) e o cliente no fim da lista. */
export function registrar(indice, slug) {
  const nome = identificador(slug);
  const lista = /export const clientes: readonly Cliente\[\] = \[([^\]]*)\];/;
  const atual = indice.match(lista);
  if (!atual) throw new Error('não achei "export const clientes: readonly Cliente[] = [...]" em clientes/index.ts');

  const imports = [...indice.matchAll(/^import \w+ from "\.\/[^"]+";\n/gm)].map((m) => m[0]);
  if (imports.length === 0) throw new Error("não achei os imports dos clientes em clientes/index.ts");
  const novos = [...imports, `import ${nome} from "./${slug}";\n`].sort((a, b) => {
    const caminho = (linha) => linha.match(/"([^"]+)"/)[1];
    return caminho(a).localeCompare(caminho(b));
  });

  const primeiro = indice.indexOf(imports[0]);
  const ultimo = indice.indexOf(imports.at(-1)) + imports.at(-1).length;
  const comImports = indice.slice(0, primeiro) + novos.join("") + indice.slice(ultimo);
  const itens = atual[1]
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return comImports.replace(lista, `export const clientes: readonly Cliente[] = [${[...itens, nome].join(", ")}];`);
}

/** Configuração do cliente novo, a partir do texto do modelo. */
export function configuracaoNova(modelo, slug, nome) {
  if (!/^ {2}slug: "[^"]+",$/m.test(modelo) || !/^ {2}nome: "[^"]+",$/m.test(modelo)) {
    throw new Error(`o modelo clientes/${MODELO}.ts não tem as linhas slug e nome no formato esperado`);
  }
  return (
    modelo
      .replace(/^ {2}slug: "[^"]+",$/m, `  slug: "${slug}",`)
      .replace(/^ {2}nome: "[^"]+",$/m, `  nome: ${JSON.stringify(nome)},`)
      .replaceAll(`/clientes/${MODELO}/`, `/clientes/${slug}/`)
      // O aviso de demonstração sai, junto com a linha em branco antes dele.
      .replace(/\n*^ {2}avisoPortfolio: .*\n/m, "\n")
  );
}

/** Cria o cliente dentro de `raiz` (a pasta do projeto). Devolve os caminhos criados ou alterados. */
export function criarCliente({ raiz, slug, nome }) {
  if (!SLUG.test(slug ?? "")) {
    throw new Error(`slug "${slug ?? ""}" inválido: use só letras minúsculas, números e hífen (ex.: barbearia-do-joao)`);
  }
  if (!nome?.trim()) throw new Error('falta o nome da barbearia (ex.: "Barbearia do João")');

  const arquivo = join(raiz, "clientes", `${slug}.ts`);
  const pasta = join(raiz, "public", "clientes", slug);
  for (const caminho of [arquivo, pasta]) {
    if (existsSync(caminho)) throw new Error(`${caminho} já existe`);
  }

  const indice = join(raiz, "clientes", "index.ts");
  const indiceNovo = registrar(readFileSync(indice, "utf8"), slug);
  const config = configuracaoNova(readFileSync(join(raiz, "clientes", `${MODELO}.ts`), "utf8"), slug, nome.trim());

  cpSync(join(raiz, "public", "clientes", MODELO), pasta, { recursive: true });
  writeFileSync(arquivo, config);
  writeFileSync(indice, indiceNovo);
  return [arquivo, pasta, indice];
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [slug, nome] = process.argv.slice(2);
  const raiz = resolve(fileURLToPath(new URL("..", import.meta.url)));
  try {
    criarCliente({ raiz, slug, nome });
  } catch (e) {
    console.error(`Erro: ${e.message}\n\nUso: npm run novo-cliente -- barbearia-do-joao "Barbearia do João"`);
    process.exit(1);
  }
  console.log(`Cliente "${slug}" criado:
  clientes/${slug}.ts
  public/clientes/${slug}/   (ícone, capa e fotos provisórias)

Agora troque, em clientes/${slug}.ts:
  - whatsapp, telefoneExibicao, instagram e endereço
  - slogan, descrição, serviços, preços, horários, cores e depoimentos
  - as fotos em public/clientes/${slug}/

Para ver:     CLIENTE=${slug} npm run dev
Para conferir: npm run validar   (aponta o que ainda está igual ao modelo)`);
}
