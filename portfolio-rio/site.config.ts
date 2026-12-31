// ============================================================
// CONFIGURAÇÃO DO CLIENTE
// Para fazer o site de uma barbearia nova, edite SÓ este arquivo
// e troque as fotos da pasta public/galeria.
//
// Esta é a versão de PORTFÓLIO: a barbearia é fictícia.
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
  nome: "Pedra & Mar Barbearia",
  slogan: "Corte na régua, papo bom e cerveja gelada. Em Botafogo.",
  descricao:
    "Barbearia em Botafogo com cortes modernos e clássicos, barba na toalha quente e ambiente descontraído com a cara do Rio.",

  // Número com DDI e DDD, só dígitos. Ex.: 5521999998888
  // No portfólio, coloque o SEU número: quem testar o botão fala com você.
  whatsapp: "5521000000000",
  mensagemWhatsapp: "Fala! Vim pelo site e queria marcar um horário.",
  instagram: "pedraemarbarbearia",
  telefoneExibicao: "(21) 00000-0000",

  // Fuso da barbearia, usado no selo "Aberto agora". O Rio usa o mesmo de SP.
  fusoHorario: "America/Sao_Paulo",

  endereco: {
    rua: "Rua Voluntários da Pátria, 999",
    bairro: "Botafogo",
    cidade: "Rio de Janeiro",
    estado: "RJ",
    cep: "22270-000",
  },

  // Cores do tema. Troque para a identidade visual do cliente.
  cores: {
    primaria: "#0e6b66", // verde-mar: botões e destaques
    fundo: "#f5eee3", // areia
    fundoAlternativo: "#fffaf3",
    texto: "#1d2a2c",
    textoSuave: "#5c6a6c",
    borda: "#1d2a2c1f",
    textoBotao: "#ffffff",
  },

  servicos: [
    { nome: "Corte", descricao: "Degradê, social ou na tesoura", preco: "R$ 60", duracao: "45 min" },
    { nome: "Barba", descricao: "Toalha quente, navalha e balm", preco: "R$ 45", duracao: "30 min" },
    { nome: "Corte + Barba", descricao: "O combo mais pedido da casa", preco: "R$ 95", duracao: "1h15" },
    { nome: "Corte infantil", descricao: "Até 12 anos, com paciência", preco: "R$ 50", duracao: "40 min" },
    { nome: "Pezinho", descricao: "Manutenção entre um corte e outro", preco: "R$ 25", duracao: "15 min" },
    { nome: "Sobrancelha", descricao: "Na navalha ou na pinça", preco: "R$ 20", duracao: "10 min" },
    { nome: "Pigmentação", descricao: "Barba ou cabelo", preco: "R$ 50", duracao: "30 min" },
    { nome: "Platinado", descricao: "Descoloração completa (a partir de)", preco: "R$ 180", duracao: "2h30" },
  ] satisfies Servico[],

  horarios: [
    { dia: "Segunda", numero: 1, abre: "13:00", fecha: "20:00" },
    { dia: "Terça", numero: 2, abre: "10:00", fecha: "20:00" },
    { dia: "Quarta", numero: 3, abre: "10:00", fecha: "20:00" },
    { dia: "Quinta", numero: 4, abre: "10:00", fecha: "21:00" },
    { dia: "Sexta", numero: 5, abre: "10:00", fecha: "21:00" },
    { dia: "Sábado", numero: 6, abre: "09:00", fecha: "18:00" },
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
    { nome: "Thiago R.", texto: "Saio do trabalho e passo direto. Degradê sempre na régua e o pessoal é gente boa demais." },
    { nome: "Bruno C.", texto: "Levei meu filho pela primeira vez e ele já pediu pra voltar. Atendimento nota 10." },
    { nome: "Felipe A.", texto: "Melhor barba que já fiz no Rio. Toalha quente faz toda a diferença." },
  ],

  // Aparece no rodapé. Deixe "" no site de um cliente real.
  avisoPortfolio: "Projeto de portfólio: barbearia fictícia, criada para demonstração.",
};

export function linkWhatsapp(mensagem = site.mensagemWhatsapp) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export function enderecoCompleto() {
  const e = site.endereco;
  return `${e.rua} - ${e.bairro}, ${e.cidade} - ${e.estado}, ${e.cep}`;
}
