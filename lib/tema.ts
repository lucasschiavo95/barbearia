import type { CSSProperties } from "react";
import type { Cliente } from "./tipos";

/** Cores do cliente como variáveis CSS, usadas por todo o globals.css. */
export function variaveisDoTema(cores: Cliente["cores"]): CSSProperties {
  return {
    "--cor-primaria": cores.primaria,
    "--cor-fundo": cores.fundo,
    "--cor-fundo-alt": cores.fundoAlternativo,
    "--cor-texto": cores.texto,
    "--cor-texto-suave": cores.textoSuave,
    "--cor-borda": cores.borda,
    "--cor-texto-botao": cores.textoBotao,
  } as CSSProperties;
}
