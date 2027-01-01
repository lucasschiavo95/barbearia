import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Ícone de "Adicionar à Tela de Início" do iPhone: precisa ser PNG (o iPhone não aceita SVG).
// Gerado no build a partir do icon.svg do cliente. O fundo na cor principal preenche os
// cantos que o próprio iPhone arredonda.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function IconeIphone() {
  const svg = readFileSync(join(process.cwd(), "public", "clientes", site.slug, "icon.svg"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: site.cores.primaria }}>
      {/* biome-ignore lint/performance/noImgElement: imagem desenhada pelo gerador de PNG, não pelo navegador */}
      <img src={`data:image/svg+xml;base64,${svg.toString("base64")}`} width={180} height={180} alt="" />
    </div>,
    size,
  );
}
