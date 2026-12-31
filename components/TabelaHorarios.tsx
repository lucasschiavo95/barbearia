"use client";

import { useEffect, useState } from "react";
import { formatarDia, momentoNoFuso, ORDEM_TABELA } from "@/lib/horario";
import { type DiaSemana, type Horarios, NOME_DIA } from "@/lib/tipos";

// Tabela de horários com o dia de hoje (no fuso da barbearia) destacado.
export default function TabelaHorarios({ horarios, fuso }: { horarios: Horarios; fuso: string }) {
  const [hoje, setHoje] = useState<DiaSemana | null>(null);

  useEffect(() => {
    const atualizar = () => setHoje(momentoNoFuso(new Date(), fuso).dia);
    atualizar();
    const intervalo = setInterval(atualizar, 60_000);
    return () => clearInterval(intervalo);
  }, [fuso]);

  return (
    <table className="horarios">
      <caption className="visualmente-oculto">Horário de funcionamento por dia da semana</caption>
      <tbody>
        {ORDEM_TABELA.map((dia) => (
          <tr key={dia} className={dia === hoje ? "horario-hoje" : undefined} aria-current={dia === hoje ? "date" : undefined}>
            <th scope="row">
              {NOME_DIA[dia]}
              {dia === hoje && <span className="marcador-hoje"> · hoje</span>}
            </th>
            <td>{formatarDia(horarios[dia])}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
