import { describe, expect, it } from "vitest";
import { contraste } from "@/lib/cores";

describe("contraste", () => {
  it("preto sobre branco é 21:1, a mesma cor é 1:1", () => {
    expect(contraste("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contraste("#0e6b66", "#0e6b66")).toBe(1);
  });
  it("não depende da ordem", () => expect(contraste("#ffffff", "#767676")).toBe(contraste("#767676", "#ffffff")));
  it("cinza #767676 sobre branco fica no limite do AA (4,54:1)", () =>
    expect(contraste("#767676", "#ffffff")).toBeCloseTo(4.54, 2));
  it("aceita forma curta e ignora transparência", () => {
    expect(contraste("#fff", "#000")).toBeCloseTo(21, 5);
    expect(contraste("#ffffff80", "#000000")).toBeCloseTo(21, 5);
  });
});
