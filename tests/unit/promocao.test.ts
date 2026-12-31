import { describe, expect, it } from "vitest";
import { hojeNoFuso, promocaoAtiva } from "@/lib/promocao";

const RIO = "America/Sao_Paulo";
const em = (iso: string) => new Date(`${iso}-03:00`);
const promo = { texto: "Semana do Pai", inicio: "2027-08-02", fim: "2027-08-08" };

describe("hojeNoFuso", () => {
  it("formata AAAA-MM-DD", () => expect(hojeNoFuso(em("2027-08-02T10:00:00"), RIO)).toBe("2027-08-02"));
  it("usa o dia do Rio, não o UTC", () => {
    // 01:00 UTC do dia 3 ainda é 22:00 do dia 2 no Rio
    expect(hojeNoFuso(new Date("2027-08-03T01:00:00Z"), RIO)).toBe("2027-08-02");
  });
});

describe("promocaoAtiva", () => {
  it("antes do início", () => expect(promocaoAtiva(promo, RIO, em("2027-08-01T23:59:00"))).toBe(false));
  it("no primeiro minuto do início", () => expect(promocaoAtiva(promo, RIO, em("2027-08-02T00:00:00"))).toBe(true));
  it("no meio", () => expect(promocaoAtiva(promo, RIO, em("2027-08-05T12:00:00"))).toBe(true));
  it("no último minuto do fim", () => expect(promocaoAtiva(promo, RIO, em("2027-08-08T23:59:00"))).toBe(true));
  it("depois do fim", () => expect(promocaoAtiva(promo, RIO, em("2027-08-09T00:00:00"))).toBe(false));
  it("sem datas: sempre", () => expect(promocaoAtiva({ texto: "x" }, RIO, em("2030-01-01T12:00:00"))).toBe(true));
  it("só com fim", () => {
    expect(promocaoAtiva({ texto: "x", fim: "2027-08-08" }, RIO, em("2020-01-01T12:00:00"))).toBe(true);
    expect(promocaoAtiva({ texto: "x", fim: "2027-08-08" }, RIO, em("2027-08-09T12:00:00"))).toBe(false);
  });
  it("só com início", () => {
    expect(promocaoAtiva({ texto: "x", inicio: "2027-08-02" }, RIO, em("2027-08-01T12:00:00"))).toBe(false);
    expect(promocaoAtiva({ texto: "x", inicio: "2027-08-02" }, RIO, em("2099-01-01T12:00:00"))).toBe(true);
  });
});
