import type { Promocao } from "./tipos";

/** Data de hoje no fuso da barbearia, no formato "AAAA-MM-DD". */
export function hojeNoFuso(agora: Date, fuso: string): string {
  // en-CA formata como AAAA-MM-DD, que pode ser comparado como texto.
  return new Intl.DateTimeFormat("en-CA", { timeZone: fuso, year: "numeric", month: "2-digit", day: "2-digit" }).format(agora);
}

/** A promoção aparece de inicio até fim, inclusive, contando os dias no fuso da barbearia. */
export function promocaoAtiva(promocao: Promocao, fuso: string, agora: Date): boolean {
  const hoje = hojeNoFuso(agora, fuso);
  if (promocao.inicio && hoje < promocao.inicio) return false;
  if (promocao.fim && hoje > promocao.fim) return false;
  return true;
}
