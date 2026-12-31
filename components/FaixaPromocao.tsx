"use client";

import { useEffect, useState } from "react";
import { promocaoAtiva } from "@/lib/promocao";
import type { Promocao } from "@/lib/tipos";
import LinkWhatsapp from "./LinkWhatsapp";

const CHAVE_FECHADA = "promocao-fechada";

// A data é conferida no navegador: o site é gerado uma vez, mas a promoção
// precisa aparecer e sumir nos dias certos sem um novo build.
export default function FaixaPromocao({ promocao, fuso, link }: { promocao: Promocao; fuso: string; link: string }) {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const fechada = sessionStorage.getItem(CHAVE_FECHADA) === promocao.texto;
    setVisivel(!fechada && promocaoAtiva(promocao, fuso, new Date()));
  }, [promocao, fuso]);

  if (!visivel) return null;

  const fechar = () => {
    sessionStorage.setItem(CHAVE_FECHADA, promocao.texto);
    setVisivel(false);
  };

  return (
    <aside className="promocao" aria-label="Promoção">
      <div className="container promocao-conteudo">
        <p>{promocao.texto}</p>
        <LinkWhatsapp href={link} origem="promocao" className="promocao-link">
          Quero
        </LinkWhatsapp>
      </div>
      <button type="button" className="promocao-fechar" onClick={fechar} aria-label="Fechar promoção">
        ×
      </button>
    </aside>
  );
}
