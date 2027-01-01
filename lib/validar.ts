import { CONTRASTE_MINIMO, contraste } from "./cores";
import { paraMinutos } from "./horario";
import { type Cliente, DIAS, type Intervalo, NOME_DIA } from "./tipos";

const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;
const COR = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

function dataValida(data: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return false;
  const d = new Date(`${data}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(data);
}

function fusoValido(fuso: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: fuso });
    return true;
  } catch {
    return false;
  }
}

/** Problemas numa lista de períodos de um dia: formato HH:MM, abre antes de fechar, em ordem e sem sobrepor. */
function problemasDosIntervalos(intervalos: readonly Intervalo[]): string[] {
  const problemas: string[] = [];
  let fimAnterior = -1;
  for (const [abre, fecha] of intervalos) {
    if (!HORA.test(abre) || !HORA.test(fecha)) {
      problemas.push(`horário "${abre}–${fecha}" deve estar no formato HH:MM`);
      continue;
    }
    if (paraMinutos(abre) >= paraMinutos(fecha)) problemas.push(`abre (${abre}) precisa ser antes de fecha (${fecha})`);
    if (paraMinutos(abre) <= fimAnterior) problemas.push("períodos fora de ordem ou sobrepostos");
    fimAnterior = paraMinutos(fecha);
  }
  return problemas;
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
  const instagramValido = (usuario: string) => /^[A-Za-z0-9._]{1,30}$/.test(usuario);
  if (c.instagram !== undefined && !instagramValido(c.instagram)) erro(`instagram "${c.instagram}" inválido (sem @ e sem link)`);
  for (const p of c.equipe ?? []) {
    if (p.instagram !== undefined && !instagramValido(p.instagram))
      erro(`equipe: instagram de ${p.nome} "${p.instagram}" inválido (sem @ e sem link)`);
  }
  if (!fusoValido(c.fusoHorario)) erro(`fusoHorario "${c.fusoHorario}" não existe (ex.: America/Sao_Paulo)`);
  if (!/^\d{5}-\d{3}$/.test(c.endereco.cep)) erro(`CEP "${c.endereco.cep}" deve estar no formato 00000-000`);
  if (!/^[A-Z]{2}$/.test(c.endereco.estado)) erro(`estado "${c.endereco.estado}" deve ser a sigla (ex.: RJ)`);
  if (c.url !== undefined && !/^https:\/\/[^\s/]+[^\s]*[^/\s]$/.test(c.url))
    erro(`url "${c.url}" deve começar com https:// e não terminar com /`);

  for (const [nome, valor] of Object.entries(c.cores)) {
    if (!COR.test(valor)) erro(`cor "${nome}" = "${valor}" deve ser hexadecimal (ex.: #c9a227)`);
  }
  if (Object.values(c.cores).every((v) => COR.test(v))) {
    for (const problema of problemasDeContraste(c.cores)) erro(problema);
  }

  for (const dia of DIAS) {
    const intervalos = c.horarios[dia];
    if (!intervalos) {
      erro(`horário de ${NOME_DIA[dia]} faltando (use [] para fechado)`);
      continue;
    }
    for (const problema of problemasDosIntervalos(intervalos)) erro(`${NOME_DIA[dia]}: ${problema}`);
  }

  const datasExcecao = new Set<string>();
  for (const e of c.excecoes ?? []) {
    if (!dataValida(e.data)) {
      erro(`exceção: data "${e.data}" deve ser AAAA-MM-DD (ex.: 2027-01-01)`);
      continue;
    }
    if (datasExcecao.has(e.data)) erro(`exceção: data ${e.data} repetida`);
    datasExcecao.add(e.data);
    if (e.motivo !== undefined && (!e.motivo.trim() || e.motivo.length > 30))
      erro(`exceção ${e.data}: motivo deve ter de 1 a 30 caracteres (aparece no selo do topo)`);
    for (const problema of problemasDosIntervalos(e.horario)) erro(`exceção ${e.data}: ${problema}`);
  }

  if (c.servicos.length === 0) erro("nenhum serviço cadastrado");
  const nomes = new Set<string>();
  for (const s of c.servicos) {
    if (nomes.has(s.nome)) erro(`serviço "${s.nome}" repetido`);
    nomes.add(s.nome);
  }

  // Fotos locais podem ser otimizadas pelo Next (tamanho e formato certos para cada tela).
  const fotos = [...c.galeria, ...(c.fotoCapa ? [c.fotoCapa] : [])];
  for (const f of fotos) {
    if (!f.src.startsWith(`/clientes/${c.slug}/`)) erro(`foto "${f.src}" deve ficar em public/clientes/${c.slug}/`);
    if (!/\.(jpe?g|png|webp|avif|svg)$/i.test(f.src)) erro(`foto "${f.src}" deve ser JPG, PNG, WebP, AVIF ou SVG`);
    if (!f.alt.trim()) erro(`foto "${f.src}" sem descrição (alt)`);
  }

  if (c.promocao) {
    const { texto, inicio, fim } = c.promocao;
    if (!texto.trim()) erro("promoção sem texto");
    if (texto.length > 90) erro(`texto da promoção tem ${texto.length} caracteres; use até 90 para caber no celular`);
    for (const [nome, data] of [
      ["inicio", inicio],
      ["fim", fim],
    ] as const) {
      if (data !== undefined && !dataValida(data)) erro(`promoção: ${nome} "${data}" deve ser uma data AAAA-MM-DD`);
    }
    if (inicio && fim && inicio > fim) erro(`promoção: inicio (${inicio}) depois do fim (${fim})`);
  }

  if (c.umamiId !== undefined && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(c.umamiId)) {
    erro(`umamiId "${c.umamiId}" deve ser o "Website ID" do Umami (formato 00000000-0000-0000-0000-000000000000)`);
  }

  return erros;
}

// Campos que identificam uma barbearia: repetidos em outro cliente, quase sempre
// significam um arquivo copiado em que se esqueceu de trocar algo.
const CAMPOS_UNICOS = [
  ["slug", (c: Cliente) => c.slug],
  ["nome", (c: Cliente) => c.nome.trim().toLowerCase()],
  ["whatsapp", (c: Cliente) => c.whatsapp],
  ["instagram", (c: Cliente) => c.instagram?.replace(/^@/, "").toLowerCase()],
  ["url", (c: Cliente) => c.url],
  ["umamiId", (c: Cliente) => c.umamiId?.toLowerCase()],
] as const;

/** Confere o cadastro inteiro: o que precisa ser único entre os clientes. */
/**
 * Pares de cores que aparecem juntos no site e precisam ser legíveis (WCAG AA, 4,5:1):
 * textos sobre os dois fundos, a cor principal usada em links e preços, e o texto dos botões.
 */
function problemasDeContraste(cores: Cliente["cores"]): string[] {
  const pares: [string, keyof Cliente["cores"], keyof Cliente["cores"]][] = [
    ["texto", "texto", "fundo"],
    ["texto", "texto", "fundoAlternativo"],
    ["textoSuave", "textoSuave", "fundo"],
    ["textoSuave", "textoSuave", "fundoAlternativo"],
    ["primaria (links e preços)", "primaria", "fundo"],
    ["primaria (links e preços)", "primaria", "fundoAlternativo"],
    ["textoBotao", "textoBotao", "primaria"],
  ];
  return pares.flatMap(([rotulo, frente, fundo]) => {
    const valor = contraste(cores[frente], cores[fundo]);
    return valor < CONTRASTE_MINIMO
      ? [
          `cores: ${rotulo} sobre ${fundo} tem contraste ${valor.toFixed(2)}:1, o mínimo é ${CONTRASTE_MINIMO}:1 (escureça ou clareie uma das duas)`,
        ]
      : [];
  });
}

export function validarCadastro(clientes: readonly Cliente[]): string[] {
  const erros: string[] = [];
  for (const [campo, valor] of CAMPOS_UNICOS) {
    const primeiroCom = new Map<string, string>();
    for (const c of clientes) {
      const v = valor(c);
      if (!v) continue;
      const outro = primeiroCom.get(v);
      if (outro) erros.push(`[${c.slug}] ${campo} é igual ao do cliente ${outro}: troque pelo desta barbearia`);
      else primeiroCom.set(v, c.slug);
    }
  }
  return erros;
}
