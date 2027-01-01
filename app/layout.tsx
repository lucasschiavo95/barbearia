import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";
import { dadosEstruturados, jsonParaScript } from "@/lib/dados-estruturados";
import { site, urlDoSite } from "@/lib/site";
import { variaveisDoTema } from "@/lib/tema";
import "./globals.css";

const fonteTexto = Inter({ subsets: ["latin"], variable: "--fonte-texto", display: "swap" });
const fonteTitulo = Playfair_Display({ subsets: ["latin"], variable: "--fonte-titulo", display: "swap" });

const url = urlDoSite();
const icone = `/clientes/${site.slug}/icon.svg`;

export const metadata: Metadata = {
  metadataBase: url ? new URL(url) : undefined,
  title: `${site.nome} | ${site.endereco.bairro}, ${site.endereco.cidade}`,
  description: site.descricao,
  // O ícone do iPhone (PNG) é gerado por app/apple-icon.tsx; com "icons" declarado aqui,
  // o Next não acrescenta o link sozinho, então ele vai explícito.
  icons: { icon: icone, apple: { url: "/apple-icon", type: "image/png", sizes: "180x180" } },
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      style={variaveisDoTema(site.cores)}
      className={`${fonteTexto.variable} ${fonteTitulo.variable}`}
      data-tema={site.tema}
    >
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
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD precisa ir como texto; jsonParaScript escapa o que fecharia a tag
          dangerouslySetInnerHTML={{ __html: jsonParaScript(dadosEstruturados(site, url)) }}
        />
      </body>
    </html>
  );
}
