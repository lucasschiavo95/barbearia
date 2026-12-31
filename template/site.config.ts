// ============================================================
// CONFIGURAÇÃO DO CLIENTE
// Para fazer o site de uma barbearia nova, edite SÓ este arquivo
// e troque as fotos da pasta public/galeria.
// ============================================================

export type Servico = {
  nome: string;
  descricao?: string;
  preco: string;
  duracao?: string;
};

export type Horario = {
  dia: string;
  // Dia da semana em JS: 0 = domingo, 1 = segunda ... 6 = sábado
  numero: number;
  abre?: string; // "09:00"
  fecha?: string; // "19:00"
};

export const site = {
  nome: "Barbearia Navalha de Ouro",
  slogan: "Corte clássico, atendimento de primeira.",
  descricao:
    "Barbearia tradicional no centro da cidade. Cortes, barba e tratamento com profissionais experientes e ambiente confortável.",

  // Número com DDI e DDD, só dígitos. Ex.: 5511999998888
  whatsapp: "5511999998888",
  mensagemWhatsapp: "Olá! Vim pelo site e gostaria de agendar um horário.",
  instagram: "navalhadeouro",
  telefoneExibicao: "(11) 99999-8888",

  // Fuso da barbearia, usado no selo "Aberto agora". O Rio usa o mesmo de SP.
  fusoHorario: "America/Sao_Paulo",

  endereco: {
    rua: "Rua das Palmeiras, 123",
    bairro: "Centro",
    cidade: "São Paulo",
    estado: "SP",
    cep: "01000-000",
  },

  // Cores do tema. Troque para a identidade visual do cliente.
  cores: {
    primaria: "#c9a227", // destaque (botões, detalhes)
    fundo: "#111111",
    fundoAlternativo: "#1b1b1b",
    texto: "#f2f2f2",
    textoSuave: "#a8a8a8",
  },

  servicos: [
    { nome: "Corte", descricao: "Tesoura ou máquina, com acabamento", preco: "R$ 45", duracao: "40 min" },
    { nome: "Barba", descricao: "Toalha quente e navalha", preco: "R$ 35", duracao: "30 min" },
    { nome: "Corte + Barba", descricao: "O combo completo", preco: "R$ 70", duracao: "1h" },
    { nome: "Pezinho", descricao: "Acabamento entre um corte e outro", preco: "R$ 15", duracao: "15 min" },
    { nome: "Sobrancelha", preco: "R$ 15", duracao: "10 min" },
    { nome: "Pigmentação", descricao: "Barba ou cabelo", preco: "R$ 40", duracao: "30 min" },
  ] satisfies Servico[],

  horarios: [
    { dia: "Segunda", numero: 1 },
    { dia: "Terça", numero: 2, abre: "09:00", fecha: "19:00" },
    { dia: "Quarta", numero: 3, abre: "09:00", fecha: "19:00" },
    { dia: "Quinta", numero: 4, abre: "09:00", fecha: "20:00" },
    { dia: "Sexta", numero: 5, abre: "09:00", fecha: "20:00" },
    { dia: "Sábado", numero: 6, abre: "08:00", fecha: "17:00" },
    { dia: "Domingo", numero: 0 },
  ] satisfies Horario[],

  // Fotos ficam em public/galeria. Coloque as do Instagram do cliente.
  galeria: [
    "/galeria/foto-1.svg",
    "/galeria/foto-2.svg",
    "/galeria/foto-3.svg",
    "/galeria/foto-4.svg",
    "/galeria/foto-5.svg",
    "/galeria/foto-6.svg",
  ],

  depoimentos: [
    { nome: "Rafael M.", texto: "Melhor barbearia da região. Sempre saio satisfeito." },
    { nome: "Lucas P.", texto: "Atendimento pontual e ambiente muito bom." },
    { nome: "André S.", texto: "Corte impecável, recomendo demais." },
  ],
};

export function linkWhatsapp(mensagem = site.mensagemWhatsapp) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export function enderecoCompleto() {
  const e = site.endereco;
  return `${e.rua} - ${e.bairro}, ${e.cidade} - ${e.estado}, ${e.cep}`;
}
