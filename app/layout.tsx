import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import type { CSSProperties, ReactNode } from "react";
import { horariosSchemaOrg } from "@/lib/horario";
import { linkComoChegar, linkInstagram } from "@/lib/links";
import { site, urlDoSite } from "@/lib/site";
import "./globals.css";

const fonteTexto = Inter({ subsets: ["latin"], variable: "--fonte-texto", display: "swap" });
const fonteTitulo = Playfair_Display({ subsets: ["latin"], variable: "--fonte-titulo", display: "swap" });

const url = urlDoSite();
const icone = `/clientes/${site.slug}/icon.svg`;

export const metadata: Metadata = {
  metadataBase: url ? new URL(url) : undefined,
  title: `${site.nome} | ${site.endereco.bairro}, ${site.endereco.cidade}`,
  description: site.descricao,
  icons: { icon: icone, apple: icone },
  alternates: url ? { canonical: "/" } : undefined,
  openGraph: {
    title: site.nome,
    description: site.slogan,
    type: "website",
    locale: "pt_BR",
    siteName: site.nome,
  },
  twitter: { card: "summary_large_image", title: site.nome, description: site.slogan },
};

export const viewport: Viewport = {
  themeColor: site.cores.fundo,
  colorScheme: site.tema === "escuro" ? "dark" : "light",
};

// Dados estruturados: ajudam o Google a mostrar endereço, horário, telefone e perguntas.
const dadosEstruturados = [
  {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: site.nome,
    description: site.descricao,
    ...(url && { url, image: `${url}/opengraph-image` }),
    telephone: `+${site.whatsapp}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.endereco.rua,
      addressLocality: site.endereco.cidade,
      addressRegion: site.endereco.estado,
      postalCode: site.endereco.cep,
      addressCountry: "BR",
    },
    openingHoursSpecification: horariosSchemaOrg(site.horarios),
    hasMap: linkComoChegar(site),
    ...(site.instagram && { sameAs: [linkInstagram(site.instagram)] }),
    makesOffer: site.servicos.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.nome },
      ...(/^R\$ ?[\d.,]+$/.test(s.preco) && {
        price: s.preco.replace(/[^\d,]/g, "").replace(",", "."),
        priceCurrency: "BRL",
      }),
    })),
  },
  ...(site.perguntas?.length
    ? [
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: site.perguntas.map((p) => ({
            "@type": "Question",
            name: p.pergunta,
            acceptedAnswer: { "@type": "Answer", text: p.resposta },
          })),
        },
      ]
    : []),
];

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
    <html lang="pt-BR" style={tema} className={`${fonteTexto.variable} ${fonteTitulo.variable}`} data-tema={site.tema}>
      <body>
        <a href="#conteudo" className="pular-para-conteudo">
          Pular para o conteúdo
        </a>
        {children}
        {site.umamiId && (
          // Estatísticas sem cookies: visitas e cliques marcados com data-umami-event.
          <Script src="https://cloud.umami.is/script.js" data-website-id={site.umamiId} strategy="afterInteractive" />
        )}
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD precisa ir como texto. JSON.stringify não escapa "</script>"; o replace impede que um texto da configuração feche a tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
