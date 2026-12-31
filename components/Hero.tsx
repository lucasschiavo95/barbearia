import { site } from "@/lib/site";
import { linkWhatsapp } from "@/lib/links";
import StatusAberto from "./StatusAberto";

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-conteudo">
        <StatusAberto horarios={site.horarios} fuso={site.fusoHorario} />
        <h1>{site.nome}</h1>
        <p className="hero-slogan">{site.slogan}</p>
        <div className="hero-botoes">
          <a href={linkWhatsapp(site)} className="botao" target="_blank" rel="noopener noreferrer">
            Agendar pelo WhatsApp
          </a>
          <a href="#servicos" className="botao botao-contorno">
            Ver serviços
          </a>
        </div>
        <p className="hero-endereco">
          {site.endereco.bairro} · {site.endereco.cidade}
        </p>
      </div>
    </section>
  );
}
