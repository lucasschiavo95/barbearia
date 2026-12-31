import { describe, expect, it } from "vitest";
import { clientes } from "@/clientes";
import { dadosEstruturados, jsonParaScript, precoSchemaOrg } from "@/lib/dados-estruturados";
import { variaveisDoTema } from "@/lib/tema";

const base = clientes[0];
type Barbearia = { url?: string; makesOffer: { price?: string }[]; sameAs?: string[] };

describe("precoSchemaOrg", () => {
  it("valor simples", () => expect(precoSchemaOrg("R$ 45")).toBe("45"));
  it("com centavos e milhar", () => expect(precoSchemaOrg("R$ 1.200,50")).toBe("1200.50"));
  it("sem espaço depois do R$", () => expect(precoSchemaOrg("R$80")).toBe("80"));
  it("texto junto não vira preço", () => expect(precoSchemaOrg("a partir de R$ 50")).toBeUndefined());
  it("sob consulta não vira preço", () => expect(precoSchemaOrg("Sob consulta")).toBeUndefined());
});

describe("dadosEstruturados", () => {
  it("barbearia e perguntas frequentes, quando há perguntas", () => {
    const tipos = dadosEstruturados({ ...base, perguntas: [{ pergunta: "P?", resposta: "R." }] }, undefined).map(
      (d) => (d as { "@type": string })["@type"],
    );
    expect(tipos).toEqual(["BarberShop", "FAQPage"]);
  });

  it("só a barbearia, sem perguntas", () => {
    expect(dadosEstruturados({ ...base, perguntas: [] })).toHaveLength(1);
    expect(dadosEstruturados({ ...base, perguntas: undefined })).toHaveLength(1);
  });

  it("url e imagem só quando o endereço do site é conhecido", () => {
    expect((dadosEstruturados(base)[0] as Barbearia).url).toBeUndefined();
    expect((dadosEstruturados(base, "https://exemplo.com.br")[0] as Barbearia).url).toBe("https://exemplo.com.br");
  });

  it("preço só nos serviços com valor", () => {
    const servicos = [
      { nome: "Corte", preco: "R$ 50" },
      { nome: "Platinado", preco: "Sob consulta" },
    ];
    const ofertas = (dadosEstruturados({ ...base, servicos })[0] as Barbearia).makesOffer;
    expect(ofertas.map((o) => o.price)).toEqual(["50", undefined]);
  });

  it("Instagram sem @ no link", () => {
    expect((dadosEstruturados({ ...base, instagram: "barbearia" })[0] as Barbearia).sameAs).toEqual([
      "https://instagram.com/barbearia",
    ]);
  });
});

describe("jsonParaScript", () => {
  it("um texto da configuração não fecha a tag <script>", () => {
    const json = jsonParaScript({ texto: "</script><script>alert(1)</script>" });
    expect(json).not.toContain("</script>");
    expect(JSON.parse(json)).toEqual({ texto: "</script><script>alert(1)</script>" });
  });
});

describe("variaveisDoTema", () => {
  it("uma variável CSS por cor", () => {
    expect(variaveisDoTema(base.cores)).toMatchObject({
      "--cor-primaria": base.cores.primaria,
      "--cor-fundo-alt": base.cores.fundoAlternativo,
      "--cor-texto-botao": base.cores.textoBotao,
    });
  });
});
