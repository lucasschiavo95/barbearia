"use client";

import { useState } from "react";

// O mapa do Google só carrega quando a pessoa pede: a página abre mais rápido
// e nenhum dado vai para o Google sem o visitante escolher.
export default function Mapa({ src, titulo }: { src: string; titulo: string }) {
  const [carregar, setCarregar] = useState(false);

  if (carregar) {
    return <iframe className="mapa" title={titulo} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />;
  }

  return (
    <div className="mapa mapa-espera">
      <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M12 21s-7-6.1-7-11.5a7 7 0 1 1 14 0C19 14.9 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
      <button type="button" className="botao" onClick={() => setCarregar(true)}>
        Mostrar mapa
      </button>
      <p>O mapa é carregado do Google Maps.</p>
    </div>
  );
}
