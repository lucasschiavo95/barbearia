import { definirCliente } from "@/lib/tipos";

// Versão de portfólio, tema claro. A barbearia é fictícia.
export default definirCliente({
  slug: "pedra-e-mar",
  nome: "Pedra & Mar Barbearia",
  slogan: "Corte na régua, papo bom e cerveja gelada. Em Botafogo.",
  descricao:
    "Barbearia em Botafogo com cortes modernos e clássicos, barba na toalha quente e ambiente descontraído com a cara do Rio.",

  // No portfólio, coloque o SEU número: quem testar o botão fala com você.
  whatsapp: "5521000000000",
  mensagemWhatsapp: "Fala! Vim pelo site e queria marcar um horário.",
  telefoneExibicao: "(21) 00000-0000",
  instagram: "pedraemarbarbearia",

  fusoHorario: "America/Sao_Paulo",
  endereco: {
    rua: "Rua Voluntários da Pátria, 999",
    bairro: "Botafogo",
    cidade: "Rio de Janeiro",
    estado: "RJ",
    cep: "22270-000",
  },

  tema: "claro",
  cores: {
    primaria: "#0e6b66",
    fundo: "#f5eee3",
    fundoAlternativo: "#fffaf3",
    texto: "#1d2a2c",
    textoSuave: "#56635f",
    borda: "#1d2a2c1f",
    textoBotao: "#ffffff",
  },

  promocao: {
    texto: "Toda terça: corte + barba por R$ 80",
    mensagemWhatsapp: "Fala! Quero a promoção de terça: corte + barba por R$ 80.",
  },

  servicos: [
    { nome: "Corte", descricao: "Degradê, social ou na tesoura", preco: "R$ 60", duracao: "45 min" },
    { nome: "Barba", descricao: "Toalha quente, navalha e balm", preco: "R$ 45", duracao: "30 min" },
    { nome: "Corte + Barba", descricao: "O combo mais pedido da casa", preco: "R$ 95", duracao: "1h15", destaque: true },
    { nome: "Corte infantil", descricao: "Até 12 anos, com paciência", preco: "R$ 50", duracao: "40 min" },
    { nome: "Pezinho", descricao: "Manutenção entre um corte e outro", preco: "R$ 25", duracao: "15 min" },
    { nome: "Sobrancelha", descricao: "Na navalha ou na pinça", preco: "R$ 20", duracao: "10 min" },
    { nome: "Pigmentação", descricao: "Barba ou cabelo", preco: "R$ 50", duracao: "30 min" },
    { nome: "Platinado", descricao: "Descoloração completa (a partir de)", preco: "R$ 180", duracao: "2h30" },
  ],

  horarios: {
    segunda: [["13:00", "20:00"]],
    terca: [["10:00", "20:00"]],
    quarta: [["10:00", "20:00"]],
    quinta: [["10:00", "21:00"]],
    sexta: [["10:00", "21:00"]],
    sabado: [["09:00", "18:00"]],
    domingo: [],
  },
  // Feriados e dias especiais: valem no lugar do horário da semana. [] = fechado.
  excecoes: [
    { data: "2026-12-31", horario: [["10:00", "16:00"]], motivo: "Véspera de Ano Novo" },
    { data: "2027-01-01", horario: [], motivo: "Ano Novo" },
    { data: "2027-02-08", horario: [], motivo: "Carnaval" },
    { data: "2027-02-09", horario: [], motivo: "Carnaval" },
    { data: "2027-02-10", horario: [["13:00", "21:00"]], motivo: "Quarta de Cinzas" },
  ],

  galeria: [
    { src: "/clientes/pedra-e-mar/galeria/foto-1.svg", alt: "Degradê na régua" },
    { src: "/clientes/pedra-e-mar/galeria/foto-2.svg", alt: "Barba completa" },
    { src: "/clientes/pedra-e-mar/galeria/foto-3.svg", alt: "Corte social clássico" },
    { src: "/clientes/pedra-e-mar/galeria/foto-4.svg", alt: "Cabelo platinado" },
    { src: "/clientes/pedra-e-mar/galeria/foto-5.svg", alt: "Corte infantil" },
    { src: "/clientes/pedra-e-mar/galeria/foto-6.svg", alt: "Espaço da barbearia" },
  ],

  depoimentos: [
    { nome: "Thiago R.", texto: "Saio do trabalho e passo direto. Degradê sempre na régua e o pessoal é gente boa demais." },
    { nome: "Bruno C.", texto: "Levei meu filho pela primeira vez e ele já pediu pra voltar. Atendimento nota 10." },
    { nome: "Felipe A.", texto: "Melhor barba que já fiz no Rio. Toalha quente faz toda a diferença." },
  ],

  equipe: [
    { nome: "Marcão", especialidade: "Degradê e navalhado" },
    { nome: "Dudu", especialidade: "Barba e pigmentação" },
    { nome: "Rafa", especialidade: "Platinado e corte infantil" },
  ],

  pagamentos: ["pix", "credito", "debito", "dinheiro"],

  perguntas: [
    {
      pergunta: "Preciso agendar?",
      resposta: "É melhor agendar pelo WhatsApp, principalmente no fim de semana. Se tiver cadeira livre, atendemos na hora.",
    },
    { pergunta: "Tem onde estacionar?", resposta: "Tem estacionamento rotativo na rua e um estacionamento pago a uma quadra." },
    { pergunta: "Corta cabelo de criança?", resposta: "Sim! Corte infantil para até 12 anos, com toda a paciência." },
    { pergunta: "Quais formas de pagamento vocês aceitam?", resposta: "Pix, cartão de crédito e débito, e dinheiro." },
  ],

  avisoPortfolio: "Projeto de portfólio: barbearia fictícia, criada para demonstração.",
});
