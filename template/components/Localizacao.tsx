import { site, enderecoCompleto, linkWhatsapp } from "@/site.config";

export default function Localizacao() {
  const endereco = encodeURIComponent(enderecoCompleto());

  return (
    <section id="localizacao" className="secao secao-alt">
      <div className="container localizacao">
        <div>
          <h2 className="titulo-secao">Onde estamos</h2>
          <address className="endereco">
            {site.endereco.rua}
            <br />
            {site.endereco.bairro}, {site.endereco.cidade} - {site.endereco.estado}
            <br />
            CEP {site.endereco.cep}
          </address>
          <p>
            <a href={linkWhatsapp()} target="_blank" rel="noopener noreferrer">
              {site.telefoneExibicao}
            </a>
          </p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${endereco}`}
            className="botao botao-contorno"
            target="_blank"
            rel="noopener noreferrer"
          >
            Como chegar
          </a>

          <h3 className="horarios-titulo">Horário de funcionamento</h3>
          <table className="horarios">
            <tbody>
              {site.horarios.map((h) => (
                <tr key={h.dia}>
                  <td>{h.dia}</td>
                  <td>{h.abre && h.fecha ? `${h.abre} às ${h.fecha}` : "Fechado"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <iframe
          className="mapa"
          title={`Mapa: ${site.nome}`}
          src={`https://www.google.com/maps?q=${endereco}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
