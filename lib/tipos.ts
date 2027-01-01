// Formato da configuração de cada cliente (um arquivo em clientes/).

export type DiaSemana = "domingo" | "segunda" | "terca" | "quarta" | "quinta" | "sexta" | "sabado";

/** Ordem do Date.getDay() do JavaScript: 0 = domingo ... 6 = sábado. */
export const DIAS: readonly DiaSemana[] = ["domingo", "segunda", "terca", "quarta", "quinta", "sexta", "sabado"];

export const NOME_DIA: Record<DiaSemana, string> = {
  domingo: "Domingo",
  segunda: "Segunda",
  terca: "Terça",
  quarta: "Quarta",
  quinta: "Quinta",
  sexta: "Sexta",
  sabado: "Sábado",
};

/** Um período aberto, de "HH:MM" a "HH:MM". */
export type Intervalo = readonly [abre: string, fecha: string];

/**
 * Períodos abertos de cada dia. Lista vazia = fechado.
 * Mais de um período = pausa no meio (ex.: almoço).
 */
export type Horarios = Record<DiaSemana, readonly Intervalo[]>;

/** Dia com horário diferente do normal: feriado, véspera, férias. `horario: []` = fechado. */
export type Excecao = { data: string; horario: readonly Intervalo[]; motivo?: string };

export type Servico = {
  nome: string;
  descricao?: string;
  preco: string;
  duracao?: string;
  destaque?: boolean;
};

export type Foto = { src: string; alt: string };

export type Depoimento = { nome: string; texto: string; nota?: 1 | 2 | 3 | 4 | 5 };

export type Pergunta = { pergunta: string; resposta: string };

export type Profissional = { nome: string; especialidade?: string; instagram?: string };

export type Pagamento = "pix" | "credito" | "debito" | "dinheiro" | "vale";

export type Promocao = {
  /** Texto da faixa, ex.: "Toda terça: corte + barba por R$ 80". */
  texto: string;
  /** Mensagem do WhatsApp ao clicar em "Quero". Sem ela, usa a mensagem padrão. */
  mensagemWhatsapp?: string;
  /** Primeiro dia em que aparece, "AAAA-MM-DD". Sem data, aparece desde já. */
  inicio?: string;
  /** Último dia em que aparece, "AAAA-MM-DD". Sem data, não expira. */
  fim?: string;
};

export type Cliente = {
  /** Identificador usado na variável CLIENTE e na pasta public/clientes/<slug>. */
  slug: string;
  nome: string;
  slogan: string;
  descricao: string;
  /** Endereço público do site, ex.: "https://pedraemar.com.br". Usado no sitemap e nas prévias. */
  url?: string;

  /** Só dígitos, com DDI e DDD. Ex.: "5521999998888". */
  whatsapp: string;
  mensagemWhatsapp: string;
  telefoneExibicao: string;
  /** Usuário do Instagram, sem @. */
  instagram?: string;

  /** Fuso IANA da barbearia. Rio e São Paulo: "America/Sao_Paulo". */
  fusoHorario: string;
  endereco: {
    rua: string;
    bairro: string;
    cidade: string;
    estado: string;
    cep: string;
  };

  cores: {
    primaria: string;
    fundo: string;
    fundoAlternativo: string;
    texto: string;
    textoSuave: string;
    borda: string;
    textoBotao: string;
  };
  /** "escuro" ou "claro": ajusta detalhes como a barra de status do celular. */
  tema: "escuro" | "claro";

  /** Foto de fundo do topo, em public/clientes/<slug>/. De preferência JPG, com 1920 px de largura. */
  fotoCapa?: Foto;
  promocao?: Promocao;
  /**
   * ID do site no Umami (umami.is), para contar visitas e cliques no WhatsApp.
   * Sem ID, nenhum script de estatística é carregado.
   */
  umamiId?: string;

  servicos: readonly Servico[];
  horarios: Horarios;
  /** Feriados e dias especiais, no formato AAAA-MM-DD. Valem no lugar do horário da semana. */
  excecoes?: readonly Excecao[];
  galeria: readonly Foto[];
  depoimentos: readonly Depoimento[];
  equipe?: readonly Profissional[];
  pagamentos?: readonly Pagamento[];
  perguntas?: readonly Pergunta[];

  /** Texto no rodapé dizendo que é um projeto de demonstração. Deixe vazio num cliente real. */
  avisoPortfolio?: string;
};

/** Ajuda o editor a completar e conferir a configuração de um cliente. */
export function definirCliente(cliente: Cliente): Cliente {
  return cliente;
}
