"use client";

import { useEffect, useState } from "react";
import type { ItemMenu } from "./Header";
import LinkWhatsapp from "./LinkWhatsapp";

export default function MenuCelular({ itens, linkAgendar }: { itens: ItemMenu[]; linkAgendar: string }) {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;
    const fecharComEsc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    document.addEventListener("keydown", fecharComEsc);
    return () => document.removeEventListener("keydown", fecharComEsc);
  }, [aberto]);

  return (
    <div className="menu-celular">
      <button
        type="button"
        className="menu-botao"
        aria-expanded={aberto}
        aria-controls="menu-celular-lista"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        onClick={() => setAberto((a) => !a)}
      >
        <span className="menu-icone" data-aberto={aberto} aria-hidden="true" />
      </button>
      <nav id="menu-celular-lista" className="menu-lista" hidden={!aberto} aria-label="Menu">
        {itens.map((i) => (
          <a key={i.href} href={i.href} onClick={() => setAberto(false)}>
            {i.texto}
          </a>
        ))}
        <LinkWhatsapp href={linkAgendar} origem="menu" className="botao" onClick={() => setAberto(false)}>
          Agendar pelo WhatsApp
        </LinkWhatsapp>
      </nav>
    </div>
  );
}
