import { DIAS, type DiaSemana, type Excecao, type Horarios, type Intervalo, NOME_DIA } from "./tipos";

export type Status = { tipo: "aberto"; texto: string; fecha: string; fechaEmBreve: boolean } | { tipo: "fechado"; texto: string };

/** Minutos antes de fechar em que o selo passa a avisar. */
const AVISO_FECHAMENTO_MIN = 30;

export function paraMinutos(hora: string): number {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

/** Data (AAAA-MM-DD), dia da semana e minutos do dia num fuso IANA, independente do fuso do visitante. */
export function momentoNoFuso(data: Date, fuso: string): { data: string; dia: DiaSemana; minutos: number } {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: fuso,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(data);
  const valor = (tipo: Intl.DateTimeFormatPartTypes) => partes.find((p) => p.type === tipo)?.value ?? "";
  const indice = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(valor("weekday"));
  return {
    data: `${valor("year")}-${valor("month")}-${valor("day")}`,
    dia: DIAS[indice],
    minutos: Number(valor("hour")) * 60 + Number(valor("minute")),
  };
}

/** Soma dias a uma data AAAA-MM-DD, devolvendo a data e o dia da semana. */
export function somarDias(data: string, dias: number): { data: string; dia: DiaSemana } {
  const d = new Date(`${data}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return { data: d.toISOString().slice(0, 10), dia: DIAS[d.getUTCDay()] };
}

/** Dia da semana de uma data AAAA-MM-DD. */
export function diaDaSemana(data: string): DiaSemana {
  return somarDias(data, 0).dia;
}

/** "2027-01-01" → "01/01". */
export function dataCurta(data: string): string {
  return `${data.slice(8, 10)}/${data.slice(5, 7)}`;
}

export function excecaoDoDia(excecoes: readonly Excecao[] | undefined, data: string): Excecao | undefined {
  return excecoes?.find((e) => e.data === data);
}

/** Horário que vale numa data: o da exceção, se houver, senão o do dia da semana. */
export function horarioDoDia(horarios: Horarios, excecoes: readonly Excecao[] | undefined, data: string, dia: DiaSemana) {
  return excecaoDoDia(excecoes, data)?.horario ?? horarios[dia];
}

/** Dias à frente em que se procura a próxima abertura (cobre férias coletivas de uma semana). */
const BUSCA_PROXIMA_ABERTURA_DIAS = 14;

/** Calcula o selo "Aberto agora / Fechado" para um instante, considerando feriados e dias especiais. */
export function calcularStatus(horarios: Horarios, fuso: string, agora: Date, excecoes?: readonly Excecao[]): Status {
  const { data, dia, minutos } = momentoNoFuso(agora, fuso);
  const hoje = horarioDoDia(horarios, excecoes, data, dia);

  for (const [abre, fecha] of hoje) {
    if (minutos < paraMinutos(abre)) {
      return { tipo: "fechado", texto: `Abre hoje às ${abre}` };
    }
    if (minutos < paraMinutos(fecha)) {
      const restante = paraMinutos(fecha) - minutos;
      const fechaEmBreve = restante <= AVISO_FECHAMENTO_MIN;
      return {
        tipo: "aberto",
        fecha,
        fechaEmBreve,
        texto: fechaEmBreve ? `Fecha em ${restante} min` : `Aberto agora · até ${fecha}`,
      };
    }
  }

  // Fechado hoje por feriado: o motivo aparece no selo ("Fechado · Ano Novo · ...").
  const motivo = hoje.length === 0 ? excecaoDoDia(excecoes, data)?.motivo : undefined;
  const fechado = motivo ? `Fechado · ${motivo}` : "Fechado";

  for (let d = 1; d <= BUSCA_PROXIMA_ABERTURA_DIAS; d++) {
    const proximo = somarDias(data, d);
    const intervalos = horarioDoDia(horarios, excecoes, proximo.data, proximo.dia);
    if (intervalos.length === 0) continue;
    const quando = d === 1 ? "amanhã" : d <= 7 ? NOME_DIA[proximo.dia].toLowerCase() : `em ${dataCurta(proximo.data)}`;
    return { tipo: "fechado", texto: `${fechado} · abre ${quando} às ${intervalos[0][0]}` };
  }
  return { tipo: "fechado", texto: fechado };
}

/** Texto de um dia na tabela: "09:00 às 19:00", "09:00 às 12:00 e 13:00 às 19:00" ou "Fechado". */
export function formatarDia(intervalos: readonly Intervalo[]): string {
  if (intervalos.length === 0) return "Fechado";
  return intervalos.map(([a, f]) => `${a} às ${f}`).join(" e ");
}

/** Dias na ordem em que aparecem na tabela: de segunda a domingo. */
export const ORDEM_TABELA: readonly DiaSemana[] = [...DIAS.slice(1), DIAS[0]];

/** Formato schema.org para o Google (um item por período aberto). */
export function horariosSchemaOrg(horarios: Horarios) {
  const nomesEn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return DIAS.flatMap((dia, i) =>
    horarios[dia].map(([opens, closes]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: nomesEn[i],
      opens,
      closes,
    })),
  );
}

/** Feriados e dias especiais no formato do Google: fechado é abrir e fechar às 00:00. */
export function excecoesSchemaOrg(excecoes: readonly Excecao[] = []) {
  return excecoes.flatMap(({ data, horario }) =>
    (horario.length === 0 ? [["00:00", "00:00"] as const] : horario).map(([opens, closes]) => ({
      "@type": "OpeningHoursSpecification",
      validFrom: data,
      validThrough: data,
      opens,
      closes,
    })),
  );
}

/** Exceções de hoje em diante, até `dias` à frente, em ordem de data. */
export function proximasExcecoes(excecoes: readonly Excecao[] | undefined, hoje: string, dias = 30): Excecao[] {
  const limite = somarDias(hoje, dias).data;
  return [...(excecoes ?? [])].filter((e) => e.data >= hoje && e.data <= limite).sort((a, b) => a.data.localeCompare(b.data));
}
