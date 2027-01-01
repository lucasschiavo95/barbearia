import { describe, expect, it } from "vitest";
import { CLIENTE_PADRAO, clientes } from "@/clientes";
import { carregarCliente, site, urlDoSite } from "@/lib/site";

describe("carregarCliente", () => {
  it("acha o cliente pelo slug", () => expect(carregarCliente("navalha-de-ouro").nome).toBe("Barbearia Navalha de Ouro"));

  it("sem CLIENTE, usa o cliente padrão", () => expect(site.slug).toBe(process.env.CLIENTE ?? CLIENTE_PADRAO));

  it("slug inexistente: diz quais existem e que variável conferir", () => {
    expect(() => carregarCliente("barbearia-joao")).toThrow(
      /"barbearia-joao" não encontrado. Disponíveis: .*pedra-e-mar.*CLIENTE/,
    );
  });

  it("configuração com erro não chega ao site: o build para com a lista de problemas", () => {
    const comErro = { ...clientes[0], slug: "com-erro", whatsapp: "(21) 9999-8888" };
    expect(() => carregarCliente("com-erro", [comErro])).toThrow(/"com-erro" tem problemas:\n- .*whatsapp/);
  });
});

describe("urlDoSite: de onde vem o endereço do site (prévia no WhatsApp e no Google)", () => {
  const vercel = { VERCEL_PROJECT_PRODUCTION_URL: "barbearia.vercel.app" };

  it("SITE_URL vence tudo e perde a barra do fim", () =>
    expect(urlDoSite({ url: "https://cliente.com.br" }, { ...vercel, SITE_URL: "https://outro.com.br/" })).toBe(
      "https://outro.com.br",
    ));
  it("depois, a url da configuração do cliente", () =>
    expect(urlDoSite({ url: "https://cliente.com.br" }, vercel)).toBe("https://cliente.com.br"));
  it("depois, o domínio da Vercel", () => expect(urlDoSite({}, vercel)).toBe("https://barbearia.vercel.app"));
  it("sem nada disso, nenhum endereço (e nenhum link canônico)", () => expect(urlDoSite({}, {})).toBeUndefined());
});
