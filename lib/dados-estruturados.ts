import { excecoesSchemaOrg, horariosSchemaOrg } from "./horario";
import { linkComoChegar, linkInstagram } from "./links";
import type { Cliente } from "./tipos";

/** "R$ 45" → "45"; "R$ 1.200,50" → "1200.50". Preço que não é só um valor ("a partir de R$ 50") fica de fora. */
export function precoSchemaOrg(preco: string): string | undefined {
  if (!/^R\$ ?[\d.,]+$/.test(preco)) return undefined;
  return preco.replace(/[^\d,]/g, "").replace(",", ".");
}

/**
 * Dados estruturados (schema.org): ajudam o Google a mostrar endereço,
 * horário, telefone, serviços e perguntas frequentes nos resultados.
 */
export function dadosEstruturados(site: Cliente, url?: string): object[] {
  const barbearia = {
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
    ...(site.excecoes?.length && { specialOpeningHoursSpecification: excecoesSchemaOrg(site.excecoes) }),
    hasMap: linkComoChegar(site),
    ...(site.instagram && { sameAs: [linkInstagram(site.instagram)] }),
    makesOffer: site.servicos.map((s) => {
      const preco = precoSchemaOrg(s.preco);
      return {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.nome },
        ...(preco && { price: preco, priceCurrency: "BRL" }),
      };
    }),
  };

  if (!site.perguntas?.length) return [barbearia];

  const perguntas = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: site.perguntas.map((p) => ({
      "@type": "Question",
      name: p.pergunta,
      acceptedAnswer: { "@type": "Answer", text: p.resposta },
    })),
  };
  return [barbearia, perguntas];
}

/** JSON para pôr dentro de <script>: JSON.stringify não escapa "</script>", então um texto da configuração poderia fechar a tag. */
export function jsonParaScript(dados: unknown): string {
  return JSON.stringify(dados).replace(/</g, "\\u003c");
}
