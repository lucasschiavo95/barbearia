"use client";

import { useEffect, useRef, useState } from "react";
import type { ItemMenu } from "./Header";
import LinkWhatsapp from "./LinkWhatsapp";

export default function MenuCelular({ itens, linkAgendar }: { itens: ItemMenu[]; linkAgendar: string }) {
  const [aberto, setAberto] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;
    // Esc fecha e devolve o foco ao botão, para quem usa teclado não se perder na página
    const fecharComEsc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      botao.current?.focus();
    };
    document.addEventListener("keydown", fecharComEsc);
    return () => document.removeEventListener("keydown", fecharComEsc);
  }, [aberto]);

  return (
    <div className="menu-celular">
      <button
        ref={botao}
        type="button"
        className="menu-botao"
        aria-expanded={aberto}
        aria-controls="menu-celular-lista"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        onClick={() => setAberto((a) => !a)}
      >
        <span className="menu-icone" data-aberto={aberto} aria-hidden="true" />
      </button>
      {/* Escurece a página atrás do menu; tocar nela fecha o menu (no teclado, Esc faz o mesmo) */}
      {aberto && <div className="menu-fundo" aria-hidden="true" onClick={() => setAberto(false)} />}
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
