import { DIAS, NOME_DIA, type Cliente } from "./tipos";
import { paraMinutos } from "./horario";

const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;
const COR = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

function fusoValido(fuso: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: fuso });
    return true;
  } catch {
    return false;
  }
}

/**
 * Confere a configuração de um cliente e devolve a lista de problemas
 * (vazia quando está tudo certo). Roda no build e nos testes, para um
 * erro de digitação não chegar ao site no ar.
 */
export function validarCliente(c: Cliente): string[] {
  const erros: string[] = [];
  const erro = (msg: string) => erros.push(`[${c.slug || "sem slug"}] ${msg}`);

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug)) erro(`slug "${c.slug}" deve ter só letras minúsculas, números e hífens`);
  if (!c.nome.trim()) erro("nome vazio");
  if (!/^\d{12,13}$/.test(c.whatsapp)) erro(`whatsapp "${c.whatsapp}" deve ter só dígitos, com DDI e DDD (ex.: 5521999998888)`);
  if (c.instagram !== undefined && !/^[A-Za-z0-9._]{1,30}$/.test(c.instagram)) erro(`instagram "${c.instagram}" inválido (sem @ e sem link)`);
  if (!fusoValido(c.fusoHorario)) erro(`fusoHorario "${c.fusoHorario}" não existe (ex.: America/Sao_Paulo)`);
  if (!/^\d{5}-\d{3}$/.test(c.endereco.cep)) erro(`CEP "${c.endereco.cep}" deve estar no formato 00000-000`);
  if (!/^[A-Z]{2}$/.test(c.endereco.estado)) erro(`estado "${c.endereco.estado}" deve ser a sigla (ex.: RJ)`);
  if (c.url !== undefined && !/^https:\/\/[^\s/]+[^\s]*[^/\s]$/.test(c.url)) erro(`url "${c.url}" deve começar com https:// e não terminar com /`);

  for (const [nome, valor] of Object.entries(c.cores)) {
    if (!COR.test(valor)) erro(`cor "${nome}" = "${valor}" deve ser hexadecimal (ex.: #c9a227)`);
  }

  for (const dia of DIAS) {
    const intervalos = c.horarios[dia];
    if (!intervalos) {
      erro(`horário de ${NOME_DIA[dia]} faltando (use [] para fechado)`);
      continue;
    }
    let fimAnterior = -1;
    for (const [abre, fecha] of intervalos) {
      if (!HORA.test(abre) || !HORA.test(fecha)) {
        erro(`${NOME_DIA[dia]}: horário "${abre}–${fecha}" deve estar no formato HH:MM`);
        continue;
      }
      if (paraMinutos(abre) >= paraMinutos(fecha)) erro(`${NOME_DIA[dia]}: abre (${abre}) precisa ser antes de fecha (${fecha})`);
      if (paraMinutos(abre) <= fimAnterior) erro(`${NOME_DIA[dia]}: períodos fora de ordem ou sobrepostos`);
      fimAnterior = paraMinutos(fecha);
    }
  }

  if (c.servicos.length === 0) erro("nenhum serviço cadastrado");
  const nomes = new Set<string>();
  for (const s of c.servicos) {
    if (nomes.has(s.nome)) erro(`serviço "${s.nome}" repetido`);
    nomes.add(s.nome);
  }

  for (const f of c.galeria) {
    if (!f.src.startsWith(`/clientes/${c.slug}/`) && !f.src.startsWith("https://")) {
      erro(`foto "${f.src}" deve ficar em public/clientes/${c.slug}/`);
    }
    if (!f.alt.trim()) erro(`foto "${f.src}" sem descrição (alt)`);
  }

  return erros;
}
