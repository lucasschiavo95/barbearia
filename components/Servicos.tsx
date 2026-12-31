import { linkWhatsapp, mensagemServico } from "@/lib/links";
import { site } from "@/lib/site";
import LinkWhatsapp from "./LinkWhatsapp";
import Secao from "./Secao";

export default function Servicos() {
  return (
    <Secao id="servicos" titulo="Serviços">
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
              <LinkWhatsapp
                href={linkWhatsapp(site, mensagemServico(s.nome))}
                origem="servico"
                servico={s.nome}
                className="servico-link"
                aria-label={`Agendar ${s.nome} pelo WhatsApp`}
              >
                Agendar
              </LinkWhatsapp>
            </div>
          </li>
        ))}
      </ul>
    </Secao>
  );
}
