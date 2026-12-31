"use client";

import { useEffect, useState } from "react";
import { site } from "@/site.config";

type Status = { aberto: boolean; texto: string };

const DIAS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function paraMinutos(hora: string) {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

// Dia da semana e minutos do dia no fuso da barbearia,
// qualquer que seja o fuso de quem visita o site.
function agoraNaBarbearia(data: Date) {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: site.fusoHorario,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(data);
  const valor = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? "";
  return {
    dia: DIAS_EN.indexOf(valor("weekday")),
    minutos: Number(valor("hour")) * 60 + Number(valor("minute")),
  };
}

function proximaAbertura(dia: number) {
  for (let i = 1; i <= 7; i++) {
    const h = site.horarios.find((x) => x.numero === (dia + i) % 7);
    if (h?.abre && h.fecha) {
      const quando = i === 1 ? "amanhã" : h.dia.toLowerCase();
      return `abre ${quando} às ${h.abre}`;
    }
  }
  return null;
}

function calcularStatus(data: Date): Status {
  const { dia, minutos } = agoraNaBarbearia(data);
  const hoje = site.horarios.find((h) => h.numero === dia);

  if (hoje?.abre && hoje.fecha) {
    const abre = paraMinutos(hoje.abre);
    const fecha = paraMinutos(hoje.fecha);
    if (minutos < abre) return { aberto: false, texto: `Abre hoje às ${hoje.abre}` };
    if (minutos < fecha) return { aberto: true, texto: `Aberto agora · até ${hoje.fecha}` };
  }

  const proxima = proximaAbertura(dia);
  return { aberto: false, texto: proxima ? `Fechado · ${proxima}` : "Fechado" };
}

// Calculado no navegador, para refletir a hora atual.
export default function StatusAberto() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const atualizar = () => setStatus(calcularStatus(new Date()));
    atualizar();
    const intervalo = setInterval(atualizar, 60_000);
    return () => clearInterval(intervalo);
  }, []);

  if (!status) return <span className="status status-vazio" aria-hidden="true" />;

  return (
    <span className={`status ${status.aberto ? "status-aberto" : "status-fechado"}`}>
      <span className="status-ponto" />
      {status.texto}
    </span>
  );
}
