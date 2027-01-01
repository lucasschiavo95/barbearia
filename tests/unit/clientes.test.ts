import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CLIENTE_PADRAO, clientes } from "@/clientes";
import type { Cliente } from "@/lib/tipos";
import { validarCadastro, validarCliente } from "@/lib/validar";

const publico = (caminho: string) => join(__dirname, "..", "..", "public", caminho);

// Todo cliente cadastrado precisa passar aqui: é o que roda no CI antes de publicar.
describe.each(clientes.map((c) => [c.slug, c] as const))("cliente %s", (_slug, cliente) => {
  it("configuração sem erros", () => {
    expect(validarCliente(cliente)).toEqual([]);
  });

  it("tem ícone em public/clientes/<slug>/icon.svg", () => {
    expect(existsSync(publico(`clientes/${cliente.slug}/icon.svg`))).toBe(true);
  });

  it("todas as fotos (galeria e capa) existem", () => {
    for (const foto of [...cliente.galeria, ...(cliente.fotoCapa ? [cliente.fotoCapa] : [])]) {
      expect(existsSync(publico(foto.src)), foto.src).toBe(true);
    }
  });

  it("texto dos botões legível sobre a cor principal (contraste mínimo 4,5:1)", () => {
    expect(contraste(cliente.cores.textoBotao, cliente.cores.primaria)).toBeGreaterThanOrEqual(4.5);
  });

  it("texto legível sobre os dois fundos", () => {
    for (const fundo of [cliente.cores.fundo, cliente.cores.fundoAlternativo]) {
      expect(contraste(cliente.cores.texto, fundo)).toBeGreaterThanOrEqual(7);
      expect(contraste(cliente.cores.textoSuave, fundo), `textoSuave sobre ${fundo}`).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe("cadastro de clientes", () => {
  it("nenhum cliente repete slug, nome, WhatsApp, Instagram, url ou Umami de outro", () => {
    expect(validarCadastro(clientes)).toEqual([]);
  });

  it("o cliente padrão existe", () => {
    expect(clientes.some((c) => c.slug === CLIENTE_PADRAO)).toBe(true);
  });
});

describe("validarCadastro pega arquivo copiado sem trocar", () => {
  const [a, b] = clientes;
  const copia = (mudanca: Partial<Cliente>) => validarCadastro([a, { ...b, ...mudanca }]).join("\n");

  it("mesmo WhatsApp", () =>
    expect(copia({ whatsapp: a.whatsapp })).toMatch(`[${b.slug}] whatsapp é igual ao do cliente ${a.slug}`));
  it("mesmo nome, com outra caixa", () => expect(copia({ nome: a.nome.toUpperCase() })).toMatch(/nome/));
  it("mesmo Instagram, com @", () => expect(copia({ instagram: `@${a.instagram}` })).toMatch(/instagram/));
  it("mesmo slug", () => expect(copia({ slug: a.slug })).toMatch(/slug/));
  it("campos opcionais vazios não contam como repetidos", () =>
    expect(
      validarCadastro([
        { ...a, url: undefined, umamiId: undefined },
        { ...b, url: undefined, umamiId: undefined },
      ]),
    ).toEqual([]));
});

describe("validarCliente pega erros comuns", () => {
  const base = clientes[0];
  const com = (mudanca: Partial<Cliente>) => validarCliente({ ...base, ...mudanca }).join("\n");

  it("WhatsApp com formatação", () => expect(com({ whatsapp: "(21) 99999-8888" })).toMatch(/whatsapp/));
  it("WhatsApp sem DDI", () => expect(com({ whatsapp: "21999998888" })).toMatch(/whatsapp/));
  it("Instagram com @", () => expect(com({ instagram: "@barbearia" })).toMatch(/instagram/));
  it("Instagram da equipe com @", () =>
    expect(com({ equipe: [{ nome: "Marcão", instagram: "@marcao" }] })).toMatch(/equipe: instagram de Marcão/));
  it("fuso inexistente", () => expect(com({ fusoHorario: "Brasil/Rio" })).toMatch(/fusoHorario/));
  it("cor sem #", () => expect(com({ cores: { ...base.cores, primaria: "c9a227" } })).toMatch(/primaria/));
  it("url com barra no fim", () => expect(com({ url: "https://exemplo.com.br/" })).toMatch(/url/));
  it("CEP sem hífen", () => expect(com({ endereco: { ...base.endereco, cep: "22270000" } })).toMatch(/CEP/));
  it("slug com maiúscula", () => expect(com({ slug: "Pedra-Mar" })).toMatch(/slug/));
  it("serviço repetido", () => expect(com({ servicos: [base.servicos[0], base.servicos[0]] })).toMatch(/repetido/));
  it("foto fora da pasta do cliente", () =>
    expect(com({ galeria: [{ src: "/galeria/foto.jpg", alt: "x" }] })).toMatch(/public\/clientes/));
  it("foto sem descrição", () => expect(com({ galeria: [{ src: `/clientes/${base.slug}/a.jpg`, alt: " " }] })).toMatch(/alt/));
  it("dia da semana faltando", () => {
    const { sabado: _, ...semSabado } = base.horarios;
    expect(com({ horarios: semSabado as typeof base.horarios })).toMatch(/horário de Sábado faltando/);
  });
  it("hora mal escrita", () => expect(com({ horarios: { ...base.horarios, terca: [["9h", "19h"]] } })).toMatch(/HH:MM/));
  it("abre depois de fechar", () =>
    expect(com({ horarios: { ...base.horarios, terca: [["19:00", "09:00"]] } })).toMatch(/antes de fecha/));
  it("exceção com data no formato brasileiro", () =>
    expect(com({ excecoes: [{ data: "01/01/2027", horario: [] }] })).toMatch(/exceção: data "01\/01\/2027"/));
  it("exceção repetida", () =>
    expect(
      com({
        excecoes: [
          { data: "2027-01-01", horario: [] },
          { data: "2027-01-01", horario: [] },
        ],
      }),
    ).toMatch(/repetida/));
  it("exceção com hora mal escrita", () =>
    expect(com({ excecoes: [{ data: "2026-12-31", horario: [["9h", "15h"]] }] })).toMatch(
      /exceção 2026-12-31: horário "9h–15h"/,
    ));
  it("exceção com motivo longo demais", () =>
    expect(com({ excecoes: [{ data: "2027-01-01", horario: [], motivo: "x".repeat(31) }] })).toMatch(/motivo/));
  it("períodos sobrepostos", () =>
    expect(
      com({
        horarios: {
          ...base.horarios,
          terca: [
            ["09:00", "13:00"],
            ["12:00", "18:00"],
          ],
        },
      }),
    ).toMatch(/sobrepostos/));
  it("foto de outro site", () =>
    expect(com({ galeria: [{ src: "https://exemplo.com/foto.jpg", alt: "x" }] })).toMatch(/public\/clientes/));
  it("foto em formato não suportado", () =>
    expect(com({ galeria: [{ src: `/clientes/${base.slug}/foto.heic`, alt: "x" }] })).toMatch(/JPG/));
  it("capa fora da pasta do cliente", () => expect(com({ fotoCapa: { src: "/capa.jpg", alt: "x" } })).toMatch(/capa\.jpg/));
  it("promoção com data inválida", () =>
    expect(com({ promocao: { texto: "x", fim: "2027-02-30" } })).toMatch(/fim "2027-02-30"/));
  it("promoção com data no formato brasileiro", () =>
    expect(com({ promocao: { texto: "x", inicio: "02/08/2027" } })).toMatch(/AAAA-MM-DD/));
  it("promoção terminando antes de começar", () =>
    expect(com({ promocao: { texto: "x", inicio: "2027-08-08", fim: "2027-08-02" } })).toMatch(/depois do fim/));
  it("promoção longa demais", () => expect(com({ promocao: { texto: "x".repeat(91) } })).toMatch(/até 90/));
  it("ID do Umami errado", () => expect(com({ umamiId: "meu-site" })).toMatch(/umamiId/));
  it("promoção e Umami corretos não acusam nada", () =>
    expect(
      com({
        promocao: { texto: "Terça: corte por R$ 40", inicio: "2027-08-02", fim: "2027-08-08" },
        umamiId: "3f2a9c1e-7b4d-4e8a-9c2f-1a2b3c4d5e6f",
      }),
    ).toBe(""));
  it("configuração correta não acusa nada", () => expect(com({})).toBe(""));
});

// Contraste WCAG entre duas cores hexadecimais (a transparência é ignorada).
function contraste(a: string, b: string): number {
  const luz = (hex: string) => {
    const h = hex.replace("#", "");
    const cheio = h.length === 3 ? [...h].map((x) => x + x).join("") : h.slice(0, 6);
    const [r, g, bl] = [0, 2, 4].map((i) => {
      const v = parseInt(cheio.slice(i, i + 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [l1, l2] = [luz(a), luz(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
