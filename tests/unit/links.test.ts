import { describe, expect, it } from "vitest";
import { enderecoCompleto, linkComoChegar, linkInstagram, linkMapaEmbutido, linkWhatsapp, mensagemServico } from "@/lib/links";

const cliente = {
  whatsapp: "5521000000000",
  mensagemWhatsapp: "Olá! Quero agendar & saber preços?",
  endereco: { rua: "Rua A, 10", bairro: "Botafogo", cidade: "Rio de Janeiro", estado: "RJ", cep: "22270-000" },
};

describe("links", () => {
  it("WhatsApp usa a mensagem padrão, codificada", () => {
    const url = new URL(linkWhatsapp(cliente));
    expect(url.origin + url.pathname).toBe("https://wa.me/5521000000000");
    expect(url.searchParams.get("text")).toBe(cliente.mensagemWhatsapp);
  });

  it("WhatsApp aceita mensagem do serviço", () => {
    const url = new URL(linkWhatsapp(cliente, mensagemServico("Corte + Barba")));
    expect(url.searchParams.get("text")).toBe("Olá! Gostaria de agendar: Corte + Barba.");
  });

  it("endereço completo", () => {
    expect(enderecoCompleto(cliente)).toBe("Rua A, 10 - Botafogo, Rio de Janeiro - RJ, 22270-000");
  });

  it("Como chegar e mapa apontam para o endereço", () => {
    expect(new URL(linkComoChegar(cliente)).searchParams.get("query")).toBe(enderecoCompleto(cliente));
    const mapa = new URL(linkMapaEmbutido(cliente));
    expect(mapa.searchParams.get("q")).toBe(enderecoCompleto(cliente));
    expect(mapa.searchParams.get("output")).toBe("embed");
  });

  it("Instagram tira o @ se vier junto", () => {
    expect(linkInstagram("@barbearia")).toBe("https://instagram.com/barbearia");
    expect(linkInstagram("barbearia")).toBe("https://instagram.com/barbearia");
  });
});
