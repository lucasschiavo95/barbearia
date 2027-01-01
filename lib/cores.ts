/**
 * Contraste entre duas cores hexadecimais pela fórmula do WCAG (de 1 a 21).
 * A transparência (#rrggbbaa) é ignorada.
 */
export function contraste(a: string, b: string): number {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

function luminancia(hex: string): number {
  const h = hex.replace("#", "");
  const cheio = h.length <= 4 ? [...h.slice(0, 3)].map((x) => x + x).join("") : h.slice(0, 6);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = Number.parseInt(cheio.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Mínimo do WCAG AA para texto de tamanho normal. */
export const CONTRASTE_MINIMO = 4.5;
