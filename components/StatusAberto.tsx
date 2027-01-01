"use client";

import { useEffect, useState } from "react";
import { calcularStatus, type Status } from "@/lib/horario";
import type { Excecao, Horarios } from "@/lib/tipos";

// Calculado no navegador, para refletir a hora atual (no fuso da barbearia).
export default function StatusAberto({
  horarios,
  fuso,
  excecoes,
}: {
  horarios: Horarios;
  fuso: string;
  excecoes?: readonly Excecao[];
}) {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const atualizar = () => setStatus(calcularStatus(horarios, fuso, new Date(), excecoes));
    atualizar();
    const intervalo = setInterval(atualizar, 30_000);
    return () => clearInterval(intervalo);
  }, [horarios, fuso, excecoes]);

  if (!status) return <span className="status status-vazio" aria-hidden="true" />;

  const classe = status.tipo === "fechado" ? "status-fechado" : status.fechaEmBreve ? "status-alerta" : "status-aberto";

  return (
    <span className={`status ${classe}`} role="status">
      <span className="status-ponto" aria-hidden="true" />
      {status.texto}
    </span>
  );
}
