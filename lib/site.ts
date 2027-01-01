import { CLIENTE_PADRAO, clientes } from "@/clientes";
import type { Cliente } from "./tipos";
import { validarCliente } from "./validar";

/** Encontra o cliente pelo slug, falhando com uma mensagem clara se não existir ou tiver erro. */
export function carregarCliente(slug: string, lista: readonly Cliente[] = clientes): Cliente {
  const cliente = lista.find((c) => c.slug === slug);
  if (!cliente) {
    const disponiveis = lista.map((c) => c.slug).join(", ");
    throw new Error(`Cliente "${slug}" não encontrado. Disponíveis: ${disponiveis}. Confira a variável CLIENTE.`);
  }
  const erros = validarCliente(cliente);
  if (erros.length > 0) {
    throw new Error(`Configuração do cliente "${slug}" tem problemas:\n- ${erros.join("\n- ")}`);
  }
  return cliente;
}

/** O cliente deste build, escolhido pela variável de ambiente CLIENTE. */
export const site: Cliente = carregarCliente(process.env.CLIENTE ?? CLIENTE_PADRAO);

/** Endereço público do site: SITE_URL, depois a url do cliente, depois o domínio da Vercel. */
export function urlDoSite(
  cliente: Pick<Cliente, "url"> = site,
  env: Record<string, string | undefined> = process.env,
): string | undefined {
  if (env.SITE_URL) return env.SITE_URL.replace(/\/$/, "");
  if (cliente.url) return cliente.url;
  if (env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return undefined;
}
