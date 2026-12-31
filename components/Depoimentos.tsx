import { site } from "@/lib/site";
import Secao from "./Secao";

export default function Depoimentos() {
  if (site.depoimentos.length === 0) return null;

  return (
    <Secao id="depoimentos" titulo="O que dizem os clientes">
      <div className="depoimentos">
        {site.depoimentos.map((d) => {
          const nota = d.nota ?? 5;
          return (
            <figure key={d.nome} className="depoimento">
              <div className="estrelas" role="img" aria-label={`Nota ${nota} de 5`}>
                {"★".repeat(nota)}
                <span className="estrelas-vazias">{"★".repeat(5 - nota)}</span>
              </div>
              <blockquote>“{d.texto}”</blockquote>
              <figcaption>{d.nome}</figcaption>
            </figure>
          );
        })}
      </div>
    </Secao>
  );
}
