"use client";

import { useEffect, useState } from "react";
import { site } from "@/site.config";

function paraMinutos(hora: string) {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

function calcularStatus(agora: Date) {
  const hoje = site.horarios.find((h) => h.numero === agora.getDay());
  if (!hoje?.abre || !hoje.fecha) return { aberto: false, texto: "Fechado hoje" };

  const minutos = agora.getHours() * 60 + agora.getMinutes();
  const abre = paraMinutos(hoje.abre);
  const fecha = paraMinutos(hoje.fecha);

  if (minutos < abre) return { aberto: false, texto: `Abre hoje às ${hoje.abre}` };
  if (minutos >= fecha) return { aberto: false, texto: "Fechado agora" };
  return { aberto: true, texto: `Aberto agora · até ${hoje.fecha}` };
}

// Calculado no navegador para usar o horário de quem está visitando.
export default function StatusAberto() {
  const [status, setStatus] = useState<{ aberto: boolean; texto: string } | null>(null);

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
