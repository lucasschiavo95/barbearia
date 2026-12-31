import { site } from "@/site.config";

export default function Galeria() {
  if (site.galeria.length === 0) return null;

  return (
    <section id="galeria" className="secao secao-alt">
      <div className="container">
        <h2 className="titulo-secao">Nossos trabalhos</h2>
        <div className="galeria">
          {site.galeria.map((foto, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={foto} src={foto} alt={`Trabalho ${i + 1} da ${site.nome}`} loading="lazy" />
          ))}
        </div>
        {site.instagram && (
          <p className="galeria-instagram">
            Veja mais no Instagram:{" "}
            <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer">
              @{site.instagram}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
