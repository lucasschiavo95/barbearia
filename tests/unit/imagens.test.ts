import { describe, expect, it } from "vitest";
import { semOtimizar } from "@/lib/imagens";

describe("semOtimizar", () => {
  it("SVG não passa pelo otimizador", () => expect(semOtimizar("/clientes/x/icon.svg")).toBe(true));
  it("extensão em maiúscula também", () => expect(semOtimizar("/clientes/x/LOGO.SVG")).toBe(true));
  it("JPG passa", () => expect(semOtimizar("/clientes/x/capa.jpg")).toBe(false));
});
