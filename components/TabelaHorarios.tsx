"use client";

import { useEffect, useState } from "react";
import { dataCurta, diaDaSemana, excecaoDoDia, formatarDia, momentoNoFuso, ORDEM_TABELA, proximasExcecoes } from "@/lib/horario";
import { type DiaSemana, type Excecao, type Horarios, NOME_DIA } from "@/lib/tipos";

const motivoEntreParenteses = (e: Excecao) => (e.motivo ? ` (${e.motivo})` : "");

// Tabela da semana com o dia de hoje (no fuso da barbearia) destacado,
// e logo abaixo os feriados e dias especiais dos próximos 30 dias.
export default function TabelaHorarios({
  horarios,
  fuso,
  excecoes,
}: {
  horarios: Horarios;
  fuso: string;
  excecoes?: readonly Excecao[];
}) {
  const [hoje, setHoje] = useState<{ data: string; dia: DiaSemana } | null>(null);

  useEffect(() => {
    const atualizar = () => setHoje(momentoNoFuso(new Date(), fuso));
    atualizar();
    const intervalo = setInterval(atualizar, 60_000);
    return () => clearInterval(intervalo);
  }, [fuso]);

  const excecaoHoje = hoje ? excecaoDoDia(excecoes, hoje.data) : undefined;
  const proximas = hoje ? proximasExcecoes(excecoes, hoje.data) : [];

  return (
    <>
      <table className="horarios">
        <caption className="visualmente-oculto">Horário de funcionamento por dia da semana</caption>
        <tbody>
          {ORDEM_TABELA.map((dia) => {
            const ehHoje = dia === hoje?.dia;
            return (
              <tr key={dia} className={ehHoje ? "horario-hoje" : undefined} aria-current={ehHoje ? "date" : undefined}>
                <th scope="row">
                  {NOME_DIA[dia]}
                  {ehHoje && <span className="marcador-hoje"> · hoje</span>}
                </th>
                <td>
                  {ehHoje && excecaoHoje ? (
                    <>
                      {formatarDia(excecaoHoje.horario)}
                      {motivoEntreParenteses(excecaoHoje)}
                    </>
                  ) : (
                    formatarDia(horarios[dia])
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {proximas.length > 0 && (
        <div className="horarios-especiais">
          <h4>Horários especiais</h4>
          <ul>
            {proximas.map((e) => (
              <li key={e.data}>
                <span>
                  {NOME_DIA[diaDaSemana(e.data)].slice(0, 3)}, {dataCurta(e.data)}
                  {e.motivo && <span className="horarios-especiais-motivo"> · {e.motivo}</span>}
                </span>
                <strong>{formatarDia(e.horario)}</strong>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
