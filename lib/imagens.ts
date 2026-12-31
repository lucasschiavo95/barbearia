/** SVG já é leve e vetorial: o otimizador de imagens do Next não o converte. */
export function semOtimizar(src: string): boolean {
  return src.toLowerCase().endsWith(".svg");
}
