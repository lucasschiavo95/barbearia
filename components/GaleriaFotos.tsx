"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Foto } from "@/lib/tipos";

// SVG não passa pelo otimizador do Next; as outras imagens saem em WebP/AVIF no tamanho de cada tela.
const semOtimizar = (src: string) => src.endsWith(".svg");

// Grade de fotos que abre a foto grande ao clicar, com navegação por setas.
export default function GaleriaFotos({ fotos }: { fotos: readonly Foto[] }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [atual, setAtual] = useState<number | null>(null);

  const abrir = (i: number) => {
    setAtual(i);
    dialogo.current?.showModal();
  };
  const fechar = () => dialogo.current?.close();
  const mover = useCallback(
    (passo: number) => setAtual((i) => (i === null ? i : (i + passo + fotos.length) % fotos.length)),
    [fotos.length],
  );

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    const teclas = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    const aoFechar = () => setAtual(null);
    d.addEventListener("keydown", teclas);
    d.addEventListener("close", aoFechar);
    return () => {
      d.removeEventListener("keydown", teclas);
      d.removeEventListener("close", aoFechar);
    };
  }, [mover]);

  const foto = atual === null ? null : fotos[atual];

  return (
    <>
      <ul className="galeria">
        {fotos.map((f, i) => (
          <li key={f.src}>
            <button type="button" className="galeria-item" onClick={() => abrir(i)} aria-label={`Ampliar: ${f.alt}`}>
              <Image src={f.src} alt={f.alt} fill sizes="(max-width: 760px) 50vw, 360px" unoptimized={semOtimizar(f.src)} />
            </button>
          </li>
        ))}
      </ul>

      {/* biome-ignore lint/a11y/useKeyWithClickEvents: o clique no fundo escuro fecha; no teclado, o Esc do próprio <dialog> já fecha */}
      <dialog
        ref={dialogo}
        className="foto-ampliada"
        aria-label="Foto ampliada"
        onClick={(e) => e.target === e.currentTarget && fechar()}
      >
        {foto && (
          <figure>
            <div className="foto-ampliada-quadro">
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                sizes="(max-width: 980px) 92vw, 900px"
                unoptimized={semOtimizar(foto.src)}
              />
            </div>
            <figcaption>
              {foto.alt}{" "}
              <span className="foto-contador">
                {(atual ?? 0) + 1} de {fotos.length}
              </span>
            </figcaption>
          </figure>
        )}
        <button type="button" className="foto-fechar" onClick={fechar} aria-label="Fechar foto">
          ×
        </button>
        {fotos.length > 1 && (
          <>
            <button type="button" className="foto-seta foto-anterior" onClick={() => mover(-1)} aria-label="Foto anterior">
              ‹
            </button>
            <button type="button" className="foto-seta foto-proxima" onClick={() => mover(1)} aria-label="Próxima foto">
              ›
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
