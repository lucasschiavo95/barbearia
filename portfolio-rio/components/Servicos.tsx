import { site, linkWhatsapp } from "@/site.config";

export default function Servicos() {
  return (
    <section id="servicos" className="secao">
      <div className="container">
        <h2 className="titulo-secao">Serviços</h2>
        <ul className="servicos">
          {site.servicos.map((s) => (
            <li key={s.nome} className="servico">
              <div>
                <h3>{s.nome}</h3>
                {s.descricao && <p>{s.descricao}</p>}
                {s.duracao && <span className="servico-duracao">{s.duracao}</span>}
              </div>
              <div className="servico-direita">
                <strong className="servico-preco">{s.preco}</strong>
                <a
                  href={linkWhatsapp(`Olá! Gostaria de agendar: ${s.nome}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="servico-link"
                >
                  Agendar
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
