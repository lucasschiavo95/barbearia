import { linkComoChegar, linkMapaEmbutido, linkWhatsapp } from "@/lib/links";
import { site } from "@/lib/site";
import type { Pagamento } from "@/lib/tipos";
import LinkWhatsapp from "./LinkWhatsapp";
import Mapa from "./Mapa";
import { TituloSecao } from "./Secao";
import TabelaHorarios from "./TabelaHorarios";

const NOME_PAGAMENTO: Record<Pagamento, string> = {
  pix: "Pix",
  credito: "Crédito",
  debito: "Débito",
  dinheiro: "Dinheiro",
  vale: "Vale-presente",
};

export default function Localizacao() {
  return (
    <section id="localizacao" className="secao" aria-labelledby="titulo-localizacao">
      <div className="container localizacao">
        <div>
          <TituloSecao id="localizacao">Onde estamos</TituloSecao>
          <address className="endereco">
            {site.endereco.rua}
            <br />
            {site.endereco.bairro}, {site.endereco.cidade} - {site.endereco.estado}
            <br />
            CEP {site.endereco.cep}
            <br />
            <LinkWhatsapp href={linkWhatsapp(site)} origem="localizacao">
              {site.telefoneExibicao}
            </LinkWhatsapp>
          </address>
          <a href={linkComoChegar(site)} className="botao botao-contorno" target="_blank" rel="noopener noreferrer">
            Como chegar
          </a>

          <h3 className="subtitulo">Horário de funcionamento</h3>
          <TabelaHorarios horarios={site.horarios} fuso={site.fusoHorario} excecoes={site.excecoes} />

          {site.pagamentos?.length ? (
            <>
              <h3 className="subtitulo">Formas de pagamento</h3>
              <ul className="pagamentos">
                {site.pagamentos.map((p) => (
                  <li key={p}>{NOME_PAGAMENTO[p]}</li>
                ))}
              </ul>
            </>
          ) : null}
        </div>

        <Mapa src={linkMapaEmbutido(site)} titulo={`Mapa: ${site.nome}`} />
      </div>
    </section>
  );
}
