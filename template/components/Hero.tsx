import { site, linkWhatsapp } from "@/site.config";
import StatusAberto from "./StatusAberto";

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-conteudo">
        <StatusAberto />
        <h1>{site.nome}</h1>
        <p className="hero-slogan">{site.slogan}</p>
        <div className="hero-botoes">
          <a href={linkWhatsapp()} className="botao" target="_blank" rel="noopener noreferrer">
            Agendar pelo WhatsApp
          </a>
          <a href="#servicos" className="botao botao-contorno">Ver serviços</a>
        </div>
      </div>
    </section>
  );
}
