import { site } from "@/lib/site";
import Secao from "./Secao";

export default function Perguntas() {
  if (!site.perguntas?.length) return null;

  return (
    <Secao id="perguntas" titulo="Perguntas frequentes" estreita>
      <div className="perguntas">
        {site.perguntas.map((p) => (
          <details key={p.pergunta} className="pergunta">
            <summary>{p.pergunta}</summary>
            <p>{p.resposta}</p>
          </details>
        ))}
      </div>
    </Secao>
  );
}
