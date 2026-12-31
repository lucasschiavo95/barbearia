import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { site, enderecoCompleto } from "@/site.config";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.nome} | ${site.endereco.bairro}, ${site.endereco.cidade}`,
  description: site.descricao,
  openGraph: {
    title: site.nome,
    description: site.descricao,
    type: "website",
    locale: "pt_BR",
  },
};

// Dados estruturados: ajudam o Google a mostrar endereço, horário e telefone.
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: site.nome,
  description: site.descricao,
  telephone: `+${site.whatsapp}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.endereco.rua,
    addressLocality: site.endereco.cidade,
    addressRegion: site.endereco.estado,
    postalCode: site.endereco.cep,
    addressCountry: "BR",
  },
  openingHoursSpecification: site.horarios
    .filter((h) => h.abre && h.fecha)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][h.numero],
      opens: h.abre,
      closes: h.fecha,
    })),
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(enderecoCompleto())}`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const tema = {
    "--cor-primaria": site.cores.primaria,
    "--cor-fundo": site.cores.fundo,
    "--cor-fundo-alt": site.cores.fundoAlternativo,
    "--cor-texto": site.cores.texto,
    "--cor-texto-suave": site.cores.textoSuave,
    "--cor-borda": site.cores.borda,
    "--cor-texto-botao": site.cores.textoBotao,
  } as CSSProperties;

  return (
    <html lang="pt-BR" style={tema}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }}
        />
      </body>
    </html>
  );
}
