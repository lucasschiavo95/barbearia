import { site } from "@/site.config";

export default function Depoimentos() {
  if (site.depoimentos.length === 0) return null;

  return (
    <section className="secao">
      <div className="container">
        <h2 className="titulo-secao">O que dizem os clientes</h2>
        <div className="depoimentos">
          {site.depoimentos.map((d) => (
            <figure key={d.nome} className="depoimento">
              <div className="estrelas" aria-label="5 estrelas">★★★★★</div>
              <blockquote>“{d.texto}”</blockquote>
              <figcaption>{d.nome}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
