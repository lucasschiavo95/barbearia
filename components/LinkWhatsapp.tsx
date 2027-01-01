import type { ReactNode } from "react";

export type OrigemClique =
  "cabecalho" | "menu" | "topo" | "servico" | "promocao" | "localizacao" | "rodape" | "flutuante" | "pagina-nao-encontrada";

type Props = {
  href: string;
  origem: OrigemClique;
  /** Nome do serviço, quando o clique vem de um serviço. */
  servico?: string;
  className?: string;
  "aria-label"?: string;
  onClick?: () => void;
  children: ReactNode;
};

/**
 * Link de agendamento pelo WhatsApp. Os atributos data-umami-* fazem o Umami
 * contar o clique e de onde ele veio (sem JavaScript extra e sem cookies).
 * Sem Umami configurado, eles são simplesmente ignorados.
 */
export default function LinkWhatsapp({ href, origem, servico, children, ...resto }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-umami-event="Agendar pelo WhatsApp"
      data-umami-event-origem={origem}
      data-umami-event-servico={servico}
      {...resto}
    >
      {children}
    </a>
  );
}
