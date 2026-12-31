import { linkInstagram } from "@/lib/links";
import { site } from "@/lib/site";

function iniciais(nome: string) {
  return nome
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export default function Equipe() {
  if (!site.equipe?.length) return null;

  return (
    <section id="equipe" className="secao" aria-labelledby="titulo-equipe">
      <div className="container">
        <h2 id="titulo-equipe" className="titulo-secao">
          Nossa equipe
        </h2>
        <ul className="equipe">
          {site.equipe.map((p) => (
            <li key={p.nome} className="profissional">
              <span className="avatar" aria-hidden="true">
                {iniciais(p.nome)}
              </span>
              <h3>{p.nome}</h3>
              {p.especialidade && <p>{p.especialidade}</p>}
              {p.instagram && (
                <a href={linkInstagram(p.instagram)} target="_blank" rel="noopener noreferrer">
                  @{p.instagram}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
