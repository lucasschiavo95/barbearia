import { definirCliente } from "@/lib/tipos";

// Modelo base, tema escuro. Copie este arquivo para começar um cliente novo.
export default definirCliente({
  slug: "navalha-de-ouro",
  nome: "Barbearia Navalha de Ouro",
  slogan: "Corte clássico, atendimento de primeira.",
  descricao:
    "Barbearia tradicional no centro da cidade. Cortes, barba e tratamento com profissionais experientes e ambiente confortável.",

  // Número inválido de propósito: troque pelo do cliente (DDI + DDD + número, só dígitos).
  whatsapp: "5511000000000",
  mensagemWhatsapp: "Olá! Vim pelo site e gostaria de agendar um horário.",
  telefoneExibicao: "(11) 00000-0000",
  instagram: "navalhadeouro",

  fusoHorario: "America/Sao_Paulo",
  endereco: {
    rua: "Rua das Palmeiras, 123",
    bairro: "Centro",
    cidade: "São Paulo",
    estado: "SP",
    cep: "01000-000",
  },

  tema: "escuro",
  cores: {
    primaria: "#c9a227",
    fundo: "#111111",
    fundoAlternativo: "#1b1b1b",
    texto: "#f2f2f2",
    textoSuave: "#a8a8a8",
    borda: "#ffffff1f",
    textoBotao: "#111111",
  },

  fotoCapa: { src: "/clientes/navalha-de-ouro/capa.jpg", alt: "Interior da barbearia" },

  // Faixa de promoção no topo. Com datas, aparece só nesse período (no fuso da barbearia):
  // promocao: {
  //   texto: "Semana do Pai: corte + barba por R$ 60",
  //   mensagemWhatsapp: "Olá! Quero a promoção da Semana do Pai.",
  //   inicio: "2027-08-02",
  //   fim: "2027-08-08",
  // },

  // Estatísticas (visitas e cliques no WhatsApp): crie o site em umami.is e cole o "Website ID".
  // umamiId: "00000000-0000-0000-0000-000000000000",

  servicos: [
    { nome: "Corte", descricao: "Tesoura ou máquina, com acabamento", preco: "R$ 45", duracao: "40 min" },
    { nome: "Barba", descricao: "Toalha quente e navalha", preco: "R$ 35", duracao: "30 min" },
    { nome: "Corte + Barba", descricao: "O combo completo", preco: "R$ 70", duracao: "1h", destaque: true },
    { nome: "Pezinho", descricao: "Acabamento entre um corte e outro", preco: "R$ 15", duracao: "15 min" },
    { nome: "Sobrancelha", preco: "R$ 15", duracao: "10 min" },
    { nome: "Pigmentação", descricao: "Barba ou cabelo", preco: "R$ 40", duracao: "30 min" },
  ],

  // [] = fechado. Dois períodos = pausa para almoço.
  // biome-ignore format: uma linha por dia fica mais fácil de ler e editar
  horarios: {
    segunda: [],
    terca: [["09:00", "12:00"], ["13:00", "19:00"]],
    quarta: [["09:00", "12:00"], ["13:00", "19:00"]],
    quinta: [["09:00", "12:00"], ["13:00", "20:00"]],
    sexta: [["09:00", "12:00"], ["13:00", "20:00"]],
    sabado: [["08:00", "17:00"]],
    domingo: [],
  },
  // Feriados e dias especiais (AAAA-MM-DD): valem no lugar do horário da semana. [] = fechado.
  // excecoes: [
  //   { data: "2027-01-01", horario: [], motivo: "Ano Novo" },
  //   { data: "2027-12-24", horario: [["09:00", "14:00"]], motivo: "Véspera de Natal" },
  // ],

  galeria: [
    { src: "/clientes/navalha-de-ouro/galeria/foto-1.svg", alt: "Corte degradê" },
    { src: "/clientes/navalha-de-ouro/galeria/foto-2.svg", alt: "Barba feita na navalha" },
    { src: "/clientes/navalha-de-ouro/galeria/foto-3.svg", alt: "Corte social" },
    { src: "/clientes/navalha-de-ouro/galeria/foto-4.svg", alt: "Cabelo navalhado" },
    { src: "/clientes/navalha-de-ouro/galeria/foto-5.svg", alt: "Corte infantil" },
    { src: "/clientes/navalha-de-ouro/galeria/foto-6.svg", alt: "Ambiente da barbearia" },
  ],

  depoimentos: [
    { nome: "Rafael M.", texto: "Melhor barbearia da região. Sempre saio satisfeito." },
    { nome: "Lucas P.", texto: "Atendimento pontual e ambiente muito bom." },
    { nome: "André S.", texto: "Corte impecável, recomendo demais." },
  ],

  pagamentos: ["pix", "credito", "debito", "dinheiro"],

  perguntas: [
    {
      pergunta: "Preciso agendar?",
      resposta: "Recomendamos agendar pelo WhatsApp, mas atendemos por ordem de chegada quando há horário livre.",
    },
    { pergunta: "Quais formas de pagamento vocês aceitam?", resposta: "Pix, cartão de crédito e débito, e dinheiro." },
  ],

  avisoPortfolio: "Modelo de demonstração: dados fictícios.",
});
