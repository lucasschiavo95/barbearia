export const MODELO: string;
export function identificador(slug: string): string;
export function registrar(indice: string, slug: string): string;
export function configuracaoNova(modelo: string, slug: string, nome: string): string;
export function criarCliente(opcoes: { raiz: string; slug?: string; nome?: string }): string[];
