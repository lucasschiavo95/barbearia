import { describe, expect, it } from "vitest";
import { calcularStatus, formatarDia, horariosSchemaOrg, momentoNoFuso, ORDEM_TABELA } from "@/lib/horario";
import type { Horarios } from "@/lib/tipos";

const RIO = "America/Sao_Paulo";

// Semana de referência (dezembro de 2026): 27 = domingo, 28 = segunda ... 2 de janeiro = sábado.
const em = (iso: string) => new Date(`${iso}-03:00`);

const comAlmoco: Horarios = {
  domingo: [],
  segunda: [],
  terca: [
    ["09:00", "12:00"],
    ["13:00", "19:00"],
  ],
  quarta: [
    ["09:00", "12:00"],
    ["13:00", "19:00"],
  ],
  quinta: [["09:00", "19:00"]],
  sexta: [["09:00", "19:00"]],
  sabado: [["08:00", "17:00"]],
};

describe("momentoNoFuso", () => {
  it("usa o fuso da barbearia, não o do computador", () => {
    // 02:30 UTC de quarta = 23:30 de terça no Rio
    expect(momentoNoFuso(new Date("2026-12-30T02:30:00Z"), RIO)).toEqual({ dia: "terca", minutos: 23 * 60 + 30 });
  });

  it("meia-noite é minuto 0", () => {
    expect(momentoNoFuso(em("2026-12-30T00:00:00"), RIO)).toEqual({ dia: "quarta", minutos: 0 });
  });

  it("funciona em outros fusos", () => {
    expect(momentoNoFuso(new Date("2026-12-29T12:00:00Z"), "America/Manaus").minutos).toBe(8 * 60);
  });
});

describe("calcularStatus", () => {
  const casos: [string, string, string][] = [
    ["terça antes de abrir", "2026-12-29T08:00:00", "Abre hoje às 09:00"],
    ["terça de manhã", "2026-12-29T10:00:00", "Aberto agora · até 12:00"],
    ["terça perto do almoço", "2026-12-29T11:45:00", "Fecha em 15 min"],
    ["terça no almoço", "2026-12-29T12:30:00", "Abre hoje às 13:00"],
    ["terça meio-dia em ponto", "2026-12-29T12:00:00", "Abre hoje às 13:00"],
    ["terça à tarde", "2026-12-29T15:00:00", "Aberto agora · até 19:00"],
    ["terça 30 min antes de fechar", "2026-12-29T18:30:00", "Fecha em 30 min"],
    ["terça 31 min antes de fechar", "2026-12-29T18:29:00", "Aberto agora · até 19:00"],
    ["terça às 19h em ponto", "2026-12-29T19:00:00", "Fechado · abre amanhã às 09:00"],
    ["terça 23h59", "2026-12-29T23:59:00", "Fechado · abre amanhã às 09:00"],
    ["sábado à noite (domingo e segunda fechados)", "2027-01-02T18:00:00", "Fechado · abre terça às 09:00"],
    ["domingo", "2026-12-27T12:00:00", "Fechado · abre terça às 09:00"],
    ["segunda", "2026-12-28T12:00:00", "Fechado · abre amanhã às 09:00"],
  ];

  for (const [nome, quando, esperado] of casos) {
    it(nome, () => {
      expect(calcularStatus(comAlmoco, RIO, em(quando)).texto).toBe(esperado);
    });
  }

  it("marca o tipo e o aviso de fechamento", () => {
    expect(calcularStatus(comAlmoco, RIO, em("2026-12-29T18:50:00"))).toMatchObject({
      tipo: "aberto",
      fecha: "19:00",
      fechaEmBreve: true,
    });
    expect(calcularStatus(comAlmoco, RIO, em("2026-12-29T15:00:00"))).toMatchObject({ tipo: "aberto", fechaEmBreve: false });
    expect(calcularStatus(comAlmoco, RIO, em("2026-12-27T12:00:00")).tipo).toBe("fechado");
  });

  it("barbearia sem nenhum dia aberto", () => {
    const fechada: Horarios = { domingo: [], segunda: [], terca: [], quarta: [], quinta: [], sexta: [], sabado: [] };
    expect(calcularStatus(fechada, RIO, em("2026-12-29T15:00:00")).texto).toBe("Fechado");
  });

  it("aberto um único dia: depois de fechar, a próxima abertura é daqui a 7 dias", () => {
    const soTerca: Horarios = {
      domingo: [],
      segunda: [],
      terca: [["10:00", "18:00"]],
      quarta: [],
      quinta: [],
      sexta: [],
      sabado: [],
    };
    expect(calcularStatus(soTerca, RIO, em("2026-12-29T19:00:00")).texto).toBe("Fechado · abre terça às 10:00");
  });

  it("o mesmo instante dá o mesmo resultado em qualquer fuso do visitante", () => {
    // O cálculo depende só do instante e do fuso da barbearia.
    const instante = new Date("2026-12-29T12:00:00Z"); // 09:00 no Rio
    expect(calcularStatus(comAlmoco, RIO, instante).texto).toBe("Aberto agora · até 12:00");
  });
});

describe("formatarDia", () => {
  it("fechado", () => expect(formatarDia([])).toBe("Fechado"));
  it("um período", () => expect(formatarDia([["09:00", "19:00"]])).toBe("09:00 às 19:00"));
  it("com almoço", () =>
    expect(
      formatarDia([
        ["09:00", "12:00"],
        ["13:00", "19:00"],
      ]),
    ).toBe("09:00 às 12:00 e 13:00 às 19:00"));
});

describe("tabela e dados para o Google", () => {
  it("tabela vai de segunda a domingo", () => {
    expect(ORDEM_TABELA).toEqual(["segunda", "terca", "quarta", "quinta", "sexta", "sabado", "domingo"]);
  });

  it("um item por período aberto, com o dia em inglês", () => {
    const itens = horariosSchemaOrg(comAlmoco);
    expect(itens).toHaveLength(2 + 2 + 1 + 1 + 1);
    expect(itens[0]).toEqual({ "@type": "OpeningHoursSpecification", dayOfWeek: "Tuesday", opens: "09:00", closes: "12:00" });
  });
});
