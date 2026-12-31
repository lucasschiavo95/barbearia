import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Imagem que aparece quando o link do site é compartilhado (WhatsApp, Instagram, etc.).
export const alt = site.nome;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function ImagemDePrevia() {
  const c = site.cores;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: c.fundo,
          backgroundImage: `radial-gradient(circle at 85% 0%, ${c.primaria}55, transparent 55%)`,
          color: c.texto,
        }}
      >
        <div style={{ width: 96, height: 8, background: c.primaria, borderRadius: 4, marginBottom: 40 }} />
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>{site.nome}</div>
        <div style={{ fontSize: 38, marginTop: 28, color: c.textoSuave, maxWidth: 950 }}>{site.slogan}</div>
        <div style={{ display: "flex", marginTop: 56, fontSize: 30, color: c.primaria, fontWeight: 700 }}>
          {site.endereco.bairro} · {site.endereco.cidade} · Agende pelo WhatsApp
        </div>
      </div>
    ),
    size,
  );
}
