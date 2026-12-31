import type { Cliente } from "./tipos";

export function linkWhatsapp(cliente: Pick<Cliente, "whatsapp" | "mensagemWhatsapp">, mensagem?: string): string {
  const texto = mensagem ?? cliente.mensagemWhatsapp;
  return `https://wa.me/${cliente.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export function mensagemServico(nomeServico: string): string {
  return `Olá! Gostaria de agendar: ${nomeServico}.`;
}

export function enderecoCompleto({ endereco: e }: Pick<Cliente, "endereco">): string {
  return `${e.rua} - ${e.bairro}, ${e.cidade} - ${e.estado}, ${e.cep}`;
}

export function linkComoChegar(cliente: Pick<Cliente, "endereco">): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(enderecoCompleto(cliente))}`;
}

export function linkMapaEmbutido(cliente: Pick<Cliente, "endereco">): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(enderecoCompleto(cliente))}&output=embed`;
}

export function linkInstagram(usuario: string): string {
  return `https://instagram.com/${usuario.replace(/^@/, "")}`;
}
