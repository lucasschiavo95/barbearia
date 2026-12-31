import { site } from "@/lib/site";

export default function Perguntas() {
  if (!site.perguntas?.length) return null;

  return (
    <section id="perguntas" className="secao" aria-labelledby="titulo-perguntas">
      <div className="container container-estreito">
        <h2 id="titulo-perguntas" className="titulo-secao">
          Perguntas frequentes
        </h2>
        <div className="perguntas">
          {site.perguntas.map((p) => (
            <details key={p.pergunta} className="pergunta">
              <summary>{p.pergunta}</summary>
              <p>{p.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
