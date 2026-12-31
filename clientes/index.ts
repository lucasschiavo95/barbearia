import type { Cliente } from "@/lib/tipos";
import navalhaDeOuro from "./navalha-de-ouro";
import pedraEMar from "./pedra-e-mar";

// Para um cliente novo: crie clientes/<slug>.ts, importe aqui e acrescente na lista.
export const clientes: readonly Cliente[] = [pedraEMar, navalhaDeOuro];

export const CLIENTE_PADRAO = "pedra-e-mar";
