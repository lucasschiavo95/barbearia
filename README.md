# barbearia

Sites de uma página para barbearias, feitos em Next.js. Para fazer o site de um cliente, edite só o `site.config.ts` e troque as fotos.

| Pasta | O que é |
|---|---|
| [`template/`](template) | Modelo base, tema escuro ("Barbearia Navalha de Ouro", dados de exemplo) |
| [`portfolio-rio/`](portfolio-rio) | Versão de portfólio, tema claro: "Pedra & Mar Barbearia", barbearia **fictícia** em Botafogo (RJ) |

## Rodar

```bash
cd portfolio-rio   # ou template
npm install
npm run dev
```

Abra http://localhost:3000. Cada pasta tem um README com o passo a passo para adaptar e publicar na Vercel. Na Vercel, ao importar o repositório, escolha a pasta em **Root Directory**.

## O que os sites têm
- Agendamento pelo WhatsApp com mensagem pronta, inclusive por serviço
- Selo "Aberto agora / Fechado", calculado pelo horário de funcionamento
- Mapa, botão "Como chegar" e tabela de horários
- Botão flutuante de WhatsApp, layout para celular
- Dados estruturados para a busca local do Google
