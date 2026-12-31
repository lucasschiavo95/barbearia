import { linkInstagram } from "@/lib/links";
import { site } from "@/lib/site";
import GaleriaFotos from "./GaleriaFotos";
import Secao from "./Secao";

export default function Galeria() {
  if (site.galeria.length === 0) return null;

  return (
    <Secao id="galeria" titulo="Nossos trabalhos">
      <GaleriaFotos fotos={site.galeria} />
      {site.instagram && (
        <p className="galeria-instagram">
          Veja mais no Instagram:{" "}
          <a href={linkInstagram(site.instagram)} target="_blank" rel="noopener noreferrer">
            @{site.instagram}
          </a>
        </p>
      )}
    </Secao>
  );
}
