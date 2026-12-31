import type { ReactNode } from "react";

/** Título de seção, com o id que a seção usa em aria-labelledby. */
export function TituloSecao({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={`titulo-${id}`} className="titulo-secao">
      {children}
    </h2>
  );
}

/** Seção da página: âncora para o menu, título acessível e largura do conteúdo. */
export default function Secao({
  id,
  titulo,
  estreita = false,
  children,
}: {
  id: string;
  titulo: ReactNode;
  /** Conteúdo mais estreito, para textos corridos como as perguntas. */
  estreita?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className="secao" aria-labelledby={`titulo-${id}`}>
      <div className={estreita ? "container container-estreito" : "container"}>
        <TituloSecao id={id}>{titulo}</TituloSecao>
        {children}
      </div>
    </section>
  );
}
