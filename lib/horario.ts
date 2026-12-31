import { DIAS, NOME_DIA, type DiaSemana, type Horarios, type Intervalo } from "./tipos";

export type Status =
  | { tipo: "aberto"; texto: string; fecha: string; fechaEmBreve: boolean }
  | { tipo: "fechado"; texto: string };

/** Minutos antes de fechar em que o selo passa a avisar. */
const AVISO_FECHAMENTO_MIN = 30;

export function paraMinutos(hora: string): number {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

/** Dia da semana e minutos do dia num fuso IANA, independente do fuso do visitante. */
export function momentoNoFuso(data: Date, fuso: string): { dia: DiaSemana; minutos: number } {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: fuso,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(data);
  const valor = (tipo: Intl.DateTimeFormatPartTypes) => partes.find((p) => p.type === tipo)?.value ?? "";
  const indice = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(valor("weekday"));
  return { dia: DIAS[indice], minutos: Number(valor("hour")) * 60 + Number(valor("minute")) };
}

function proximoDiaAberto(horarios: Horarios, hoje: DiaSemana): { dia: DiaSemana; distancia: number } | null {
  const i = DIAS.indexOf(hoje);
  for (let d = 1; d <= 7; d++) {
    const dia = DIAS[(i + d) % 7];
    if (horarios[dia].length > 0) return { dia, distancia: d };
  }
  return null;
}

/** Calcula o selo "Aberto agora / Fechado" para um instante. */
export function calcularStatus(horarios: Horarios, fuso: string, agora: Date): Status {
  const { dia, minutos } = momentoNoFuso(agora, fuso);

  for (const [abre, fecha] of horarios[dia]) {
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

  const proximo = proximoDiaAberto(horarios, dia);
  if (!proximo) return { tipo: "fechado", texto: "Fechado" };
  const quando = proximo.distancia === 1 ? "amanhã" : NOME_DIA[proximo.dia].toLowerCase();
  return { tipo: "fechado", texto: `Fechado · abre ${quando} às ${horarios[proximo.dia][0][0]}` };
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
