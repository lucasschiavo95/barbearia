import { site } from "@/lib/site";
import { linkInstagram } from "@/lib/links";
import GaleriaFotos from "./GaleriaFotos";

export default function Galeria() {
  if (site.galeria.length === 0) return null;

  return (
    <section id="galeria" className="secao" aria-labelledby="titulo-galeria">
      <div className="container">
        <h2 id="titulo-galeria" className="titulo-secao">
          Nossos trabalhos
        </h2>
        <GaleriaFotos fotos={site.galeria} />
        {site.instagram && (
          <p className="galeria-instagram">
            Veja mais no Instagram:{" "}
            <a href={linkInstagram(site.instagram)} target="_blank" rel="noopener noreferrer">
              @{site.instagram}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
