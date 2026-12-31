"use client";

import { useEffect, useState } from "react";
import { promocaoAtiva } from "@/lib/promocao";
import type { Promocao } from "@/lib/tipos";
import LinkWhatsapp from "./LinkWhatsapp";

const CHAVE_FECHADA = "promocao-fechada";

// Roda enquanto a página ainda está sendo lida, antes de aparecer na tela: esconde a
// faixa se a promoção está fora das datas ou se o visitante já a fechou. Assim a faixa
// vem pronta do servidor e o conteúdo não "pula" para baixo depois de carregar.
// Lê os dados dos atributos data-*, então nenhum texto do cliente entra no código.
const ESCONDER_ANTES_DE_APARECER = `(function(){var e=document.currentScript.previousElementSibling,d=e.dataset;try{if(sessionStorage.getItem("${CHAVE_FECHADA}")===d.texto){e.hidden=true;return}}catch(_){}var h=new Intl.DateTimeFormat("en-CA",{timeZone:d.fuso,year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());if((d.inicio&&h<d.inicio)||(d.fim&&h>d.fim))e.hidden=true})()`;

// A data é conferida no navegador: o site é gerado uma vez, mas a promoção
// precisa aparecer e sumir nos dias certos sem um novo build.
export default function FaixaPromocao({ promocao, fuso, link }: { promocao: Promocao; fuso: string; link: string }) {
  const [visivel, setVisivel] = useState(true);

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
    <>
      <aside
        className="promocao"
        aria-label="Promoção"
        data-texto={promocao.texto}
        data-fuso={fuso}
        data-inicio={promocao.inicio}
        data-fim={promocao.fim}
        // O script abaixo pode pôr "hidden" antes do React assumir a página; a diferença é esperada.
        suppressHydrationWarning
      >
        <div className="container promocao-conteudo">
          {/* "R$" nunca fica numa linha e o valor na outra */}
          <p>{promocao.texto.replace(/R\$ /g, "R$\u00a0")}</p>
          <LinkWhatsapp href={link} origem="promocao" className="promocao-link">
            Quero
          </LinkWhatsapp>
        </div>
        <button type="button" className="promocao-fechar" onClick={fechar} aria-label="Fechar promoção">
          ×
        </button>
      </aside>
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: código fixo, sem nenhum texto vindo da configuração
        dangerouslySetInnerHTML={{ __html: ESCONDER_ANTES_DE_APARECER }}
      />
    </>
  );
}
