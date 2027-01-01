import Image from "next/image";
import { semOtimizar } from "@/lib/imagens";
import { linkWhatsapp } from "@/lib/links";
import { site } from "@/lib/site";
import LinkWhatsapp from "./LinkWhatsapp";
import StatusAberto from "./StatusAberto";

export default function Hero() {
  const capa = site.fotoCapa;

  return (
    <section id="inicio" className={`hero${capa ? " hero-com-foto" : ""}`}>
      {capa && (
        <Image
          src={capa.src}
          alt={capa.alt}
          fill
          priority
          sizes="100vw"
          className="hero-foto"
          unoptimized={semOtimizar(capa.src)}
        />
      )}
      <div className="container hero-conteudo">
        <StatusAberto horarios={site.horarios} fuso={site.fusoHorario} excecoes={site.excecoes} />
        <h1>{site.nome}</h1>
        <p className="hero-slogan">{site.slogan}</p>
        <div className="hero-botoes">
          <LinkWhatsapp href={linkWhatsapp(site)} origem="topo" className="botao">
            Agendar pelo WhatsApp
          </LinkWhatsapp>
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
