import type { Metadata } from "next";
import LinkWhatsapp from "@/components/LinkWhatsapp";
import { linkWhatsapp } from "@/lib/links";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Página não encontrada | ${site.nome}`,
  robots: { index: false },
};

// Endereço que não existe (link antigo, erro de digitação): mantém o visual da barbearia
// e leva de volta ao site ou direto ao agendamento.
export default function NaoEncontrada() {
  return (
    <main id="conteudo" tabIndex={-1} className="nao-encontrada">
      <div className="container container-estreito">
        <a href="/" className="logo">
          {site.nome}
        </a>
        <p className="nao-encontrada-codigo" aria-hidden="true">
          404
        </p>
        <h1>Página não encontrada</h1>
        <p>O endereço pode estar errado ou ter mudado. O site da barbearia continua no ar.</p>
        <div className="hero-botoes">
          <a href="/" className="botao">
            Ir para o início
          </a>
          <LinkWhatsapp href={linkWhatsapp(site)} origem="pagina-nao-encontrada" className="botao botao-contorno">
            Agendar pelo WhatsApp
          </LinkWhatsapp>
        </div>
      </div>
    </main>
  );
}
