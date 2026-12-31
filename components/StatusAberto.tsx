"use client";

import { useEffect, useState } from "react";
import { calcularStatus, type Status } from "@/lib/horario";
import type { Horarios } from "@/lib/tipos";

// Calculado no navegador, para refletir a hora atual (no fuso da barbearia).
export default function StatusAberto({ horarios, fuso }: { horarios: Horarios; fuso: string }) {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const atualizar = () => setStatus(calcularStatus(horarios, fuso, new Date()));
    atualizar();
    const intervalo = setInterval(atualizar, 30_000);
    return () => clearInterval(intervalo);
  }, [horarios, fuso]);

  if (!status) return <span className="status status-vazio" aria-hidden="true" />;

  const classe = status.tipo === "fechado" ? "status-fechado" : status.fechaEmBreve ? "status-alerta" : "status-aberto";

  return (
    <span className={`status ${classe}`} role="status">
      <span className="status-ponto" aria-hidden="true" />
      {status.texto}
    </span>
  );
}
