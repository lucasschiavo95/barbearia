import { site } from "@/lib/site";
import { linkWhatsapp, mensagemServico } from "@/lib/links";

export default function Servicos() {
  return (
    <section id="servicos" className="secao" aria-labelledby="titulo-servicos">
      <div className="container">
        <h2 id="titulo-servicos" className="titulo-secao">
          Serviços
        </h2>
        <ul className="servicos">
          {site.servicos.map((s) => (
            <li key={s.nome} className={`servico${s.destaque ? " servico-destaque" : ""}`}>
              <div>
                <h3>
                  {s.nome}
                  {s.destaque && <span className="selo-destaque">Mais pedido</span>}
                </h3>
                {s.descricao && <p>{s.descricao}</p>}
                {s.duracao && <span className="servico-duracao">{s.duracao}</span>}
              </div>
              <div className="servico-direita">
                <strong className="servico-preco">{s.preco}</strong>
                <a
                  href={linkWhatsapp(site, mensagemServico(s.nome))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="servico-link"
                  aria-label={`Agendar ${s.nome} pelo WhatsApp`}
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
